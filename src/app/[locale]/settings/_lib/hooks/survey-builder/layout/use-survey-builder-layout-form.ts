import {useTranslations} from 'next-intl';
import {useRouter, useSearchParams} from 'next/navigation';
import {useState} from 'react';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {
	ISurveyBuilderLayout,
	ISurveyBuilderLayoutForm,
	IUseSurveyBuilderLayoutFormReturn
} from '@settings/_lib/models/survey-builder.interface';
import {getSurveyLayoutFormSchema} from '@settings/_lib/utils/survey-layout-form-schema';
import {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IUseSurveyBuilderLayoutFormOptions} from '@settings/_lib/models/survey-builder.interface';

/**
 * Handles create / update logic for survey layouts form.
 */
export const useSurveyBuilderLayoutForm = ({
	id
}: IUseSurveyBuilderLayoutFormOptions): IUseSurveyBuilderLayoutFormReturn => {
	const t = useTranslations('survey_builder');
	const tSettings = useTranslations('settings');
	const router = useRouter();
	const isUpdateMode = !!id;
	const inputSchema = getSurveyLayoutFormSchema({t});
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();
	const revalidateLayoutsList = `${SURVEY_BUILDER_API_LINKS.GET_ALL_LAYOUTS}?${queryString}`;

	const [isSubmitLoading, setSubmitIsLoading] = useState(false);

	const {data: selectedLayout} = useKbFetch<ISurveyBuilderLayout>({
		url: SURVEY_BUILDER_API_LINKS.GET_LAYOUT_BY_ID(id!),
		swrOptions: {
			revalidateOnMount: isUpdateMode
		}
	});

	const layoutVariables = ['${logo}', '${company_name}', '${content}'];

	const revalidateSurveyLayoutsList = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [revalidateLayoutsList],
			revalidate: true
		});
	};

	const surveyLayoutActions = ({id: layoutId}: {id?: string}) => {
		return {
			create: async ({name, content, active}: ISurveyBuilderLayoutForm) => {
				await kbFetch(SURVEY_BUILDER_API_LINKS.CREATE_LAYOUT, {
					method: 'POST',
					payload: {
						name,
						content,
						active: !!active,
						variables: layoutVariables
					}
				});
			},
			update: async ({name, content, active}: ISurveyBuilderLayoutForm) => {
				await kbFetch(SURVEY_BUILDER_API_LINKS.UPDATE_LAYOUT(layoutId!), {
					method: 'PUT',
					payload: {
						name,
						content,
						active: !!active,
						variables: layoutVariables
					}
				});
			}
		};
	};

	const onSubmit = async (values: ISurveyBuilderLayoutForm) => {
		setSubmitIsLoading(true);
		try {
			const actions = surveyLayoutActions({id});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType](values);

			showSuccessToast({
				message: isUpdateMode
					? tSettings('survey_layout_updated_successfully')
					: tSettings('survey_layout_created_successfully')
			});

			router.push(
				getRouteWithLocale({
					route: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST
				})
			);
			await revalidateSurveyLayoutsList();
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setSubmitIsLoading(false);
		}
	};

	const title = isUpdateMode ? t('update_survey_layout') : t('create_survey_layout');
	const submitLabel = isUpdateMode ? tSettings('update') : tSettings('create');

	return {
		variables: layoutVariables,
		isUpdateMode,
		onSubmit,
		inputSchema,
		isSubmitLoading,
		selectedLayout: selectedLayout || undefined,
		title,
		submitLabel
	};
};
