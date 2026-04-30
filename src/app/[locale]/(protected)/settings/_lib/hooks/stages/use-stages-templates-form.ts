import {useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IStageTemplateFormValues,
	IUseStageTemplateFormParams,
	IStageTemplateFormProps
} from '@settings/_lib/models/stage.interface';
import {getStageTemplateFormInputSchema} from '@settings/_lib/utils/stages/stages-schemas';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import {useLanguages} from '@settings/_lib/hooks/use-languages';

export const useStagesTemplatesForm = ({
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

	const inputSchemas = getStageTemplateFormInputSchema({t, locale, languages});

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
