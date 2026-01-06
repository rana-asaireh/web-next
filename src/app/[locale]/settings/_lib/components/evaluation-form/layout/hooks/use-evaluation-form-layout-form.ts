import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getEvaluationFormLayoutsSchema} from '@settings/_lib/utils/evaluation-form-layout-schema';
import {
	ICreateEvaluationFormLayoutProps,
	IEvaluationFormLayout,
	IEvaluationFormLayoutForm,
	IEvaluationFormLayoutFormReturn
} from '@settings/_lib/models/evaluation-form-layouts-interface';
import {EVALUATION_FORM_LAYOUTS_API_LINKS} from '@settings/_lib/constants/api';
import {useRouter, useSearchParams} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useState} from 'react';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {EVALUATION_FORM_VARIABLES} from '../../../../constants/evaluation-form.constant';

export const useEvaluationFormLayoutForm = ({
	id
}: ICreateEvaluationFormLayoutProps): IEvaluationFormLayoutFormReturn => {
	const t = useTranslations('evaluation_form_layout');
	const router = useRouter();
	const isUpdateMode = !!id;
	const inputSchema = getEvaluationFormLayoutsSchema({t});
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();
	const revalidateLayoutsList = `${EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST}?${queryString}`;

	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();

	const {redirectToPreviousRoute} = useRouteHistory({router});

	const {data: selectedLayout} = useKbFetch<IEvaluationFormLayout>({
		url: EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_GET_BY_ID({id}),
		shouldHitApi: isUpdateMode
	});

	const variables: string[] = EVALUATION_FORM_VARIABLES;

	const revalidateEvaluationFormLayoutsRequestsData = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [revalidateLayoutsList],
			revalidate: true
		});
	};

	function evaluationFormLayoutActions({id}: {id?: string}) {
		return {
			create: async ({name, content, active}: {name: string; content: string; active: boolean}) => {
				await kbFetch(EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_CREATE, {
					method: 'POST',
					payload: {name, content, active, variables: EVALUATION_FORM_VARIABLES}
				});
			},
			update: async ({name, content, active}: {name: string; content: string; active: boolean}) => {
				await kbFetch(EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_UPDATE({id}), {
					method: 'PUT',
					payload: {name, content, active, variables: EVALUATION_FORM_VARIABLES}
				});
			}
		};
	}

	async function onSubmit(values: IEvaluationFormLayoutForm) {
		setSubmitIsLoading(true);
		try {
			resetErrors();
			const actions = evaluationFormLayoutActions({id});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType](values);

			showSuccessToast({
				message: t(
					isUpdateMode
						? 'evaluation_form_layout_updated_successfully'
						: 'evaluation_form_layout_created_successfully'
				)
			});

			redirectToPreviousRoute({
				defaultRoute: getRouteWithLocale({
					route: ADMIN_SETTINGS_ROUTES.EVALUATION_FORM_LAYOUTS_LIST
				})
			});
			await revalidateEvaluationFormLayoutsRequestsData();
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setSubmitIsLoading(false);
		}
	}
	const title = id ? t('evaluation_form_layout_title_update') : t('evaluation_form_layout_title_create');
	const submitLabel = isUpdateMode ? t('update') : t('save');

	return {
		variables,
		isUpdateMode,
		onSubmit,
		inputSchema,
		isSubmitLoading,
		selectedLayout,
		title,
		submitLabel
	};
};
