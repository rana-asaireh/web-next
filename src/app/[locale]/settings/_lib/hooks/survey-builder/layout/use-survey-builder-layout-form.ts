import {useTranslations} from 'next-intl';
import {useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {
	ISurveyBuilderLayout,
	ISurveyBuilderLayoutForm,
	IUseSurveyBuilderLayoutFormReturn,
	IUseSurveyBuilderLayoutFormOptions
} from '@settings/_lib/models/survey-builder-layout.interface';
import {getSurveyLayoutFormSchema} from '@settings/_lib/utils/survey-layout-form-schema';
import {useSurveyBuilderLayoutsActions} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layouts-actions';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';

/**
 * Handles form state and delegates create/update logic to useSurveyBuilderLayoutsActions.
 */
export const useSurveyBuilderLayoutForm = ({
	id
}: IUseSurveyBuilderLayoutFormOptions): IUseSurveyBuilderLayoutFormReturn => {
	const t = useTranslations('survey_builder');
	const tSettings = useTranslations('settings');
	const isUpdateMode = !!id;
	const inputSchema = getSurveyLayoutFormSchema({t});
	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const {error, setErrors} = useError();

	const {data: selectedLayout} = useKbFetch<ISurveyBuilderLayout>({
		url: SURVEY_BUILDER_API_LINKS.GET_LAYOUT_BY_ID(id!),
		swrOptions: {
			revalidateOnMount: isUpdateMode
		}
	});

	const {onSubmitLayoutForm, layoutVariables} = useSurveyBuilderLayoutsActions();

	const onSubmit = async (values: ISurveyBuilderLayoutForm) => {
		setSubmitIsLoading(true);
		try {
			await onSubmitLayoutForm({
				formValue: values,
				id,
				isUpdateMode
			});
		} catch (e) {
			setErrors(e as Errors);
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
		selectedLayout,
		title,
		submitLabel,
		error
	};
};
