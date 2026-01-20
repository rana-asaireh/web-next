import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	ICreateEvaluationFormLayoutProps,
	IEvaluationFormLayout,
	IEvaluationFormLayoutForm,
	IEvaluationFormLayoutFormReturn
} from '@settings/_lib/models/evaluation-form-layouts-interface';
import {EVALUATION_FORM_LAYOUTS_API_LINKS} from '@settings/_lib/constants/api';
import {useRouter} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {EVALUATION_FORM_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useEffect, useState} from 'react';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {EVALUATION_FORM_VARIABLES} from '@settings/_lib/constants/evaluation-form.constant';

export const useEvaluationFormLayoutForm = ({
	id,
	methods
}: ICreateEvaluationFormLayoutProps): IEvaluationFormLayoutFormReturn => {
	const t = useTranslations('evaluation_form');
	const router = useRouter();
	const isUpdateMode = !!id;
	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();

	const {redirectToPreviousRoute} = useRouteHistory({router});

	const {data: selectedLayout} = useKbFetch<IEvaluationFormLayout>({
		url: EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_GET_BY_ID({id}),
		shouldHitApi: isUpdateMode
	});
	useEffect(() => {
		const {name, content, active} = selectedLayout || {};
		methods?.reset({
			name,
			content,
			active
		});
	}, [selectedLayout, methods]);
	const revalidateEvaluationFormLayoutsRequestsData = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST],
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

			await revalidateEvaluationFormLayoutsRequestsData();
			redirectToPreviousRoute({
				defaultRoute: getRouteWithLocale({
					route: EVALUATION_FORM_ROUTES.LAYOUT
				})
			});
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setSubmitIsLoading(false);
		}
	}

	return {
		isUpdateMode,
		onSubmit,
		isSubmitLoading,
		selectedLayout
	};
};
