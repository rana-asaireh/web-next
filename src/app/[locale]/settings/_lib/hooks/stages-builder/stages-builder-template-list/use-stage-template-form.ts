import {useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IStageTemplateFormValues,
	IUseStageTemplateFormParams,
	IStageTemplateFormProps
} from '@settings/_lib/models/stages-builder/stage.interface';
import {getStageBuilderTemplateInputSchema} from '@settings/_lib/utils/stages-builder/stages-builder-schema';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import {useLanguages} from '@settings/_lib/hooks/use-languages';

export const useStageTemplateForm = ({
	isOpenTemplateModal,
	actionType,
	submitStageTemplate,
	onClose,
	template
}: IUseStageTemplateFormParams): IStageTemplateFormProps => {
	const t = useTranslations('stages_builder');
	const locale = useLocale();
	const {
		languages,
		defaultLanguage,
		isLoading: isLoadingLanguages
	} = useLanguages({shouldHitApi: isOpenTemplateModal});

	const inputSchemas = getStageBuilderTemplateInputSchema({t, locale, languages});

	const methods = useZodForm<IStageTemplateFormValues>({
		inputSchema: inputSchemas
	});
	const {reset} = methods;

	useEffect(() => {
		if (!isOpenTemplateModal) return;

		reset({translations: template ? template.translations : {}});
	}, [isOpenTemplateModal, template]);

	const onSubmit = async (values: IStageTemplateFormValues) => {
		const name = getFieldTranslation({field: values, locale: defaultLanguage?.abbreviation || 'EN'});
		await submitStageTemplate({
			actionType,
			payload: {
				...values,
				...(template ? {stage_template_id: template?._id || ''} : {}),
				name
			},
			closeModal: onClose,
			resetForm: reset
		});
	};

	return {
		methods,
		onSubmit,
		inputSchemas,
		isLoadingLanguages
	};
};
