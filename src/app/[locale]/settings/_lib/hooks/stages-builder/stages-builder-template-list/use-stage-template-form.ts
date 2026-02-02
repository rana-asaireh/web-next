import {useEffect} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IStageTemplateFormValues,
	ISubmitStageTemplateArgs,
	IStageTemplate
} from '@settings/_lib/models/stages-builder/stage.interface';
import {getStageBuilderTemplateInputSchema} from '@settings/_lib/utils/stages-builder/stages-builder-schema';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {LANGUAGES} from '@bloovo/web-core/constants';
import {useTranslations} from 'next-intl';

export const useStageTemplateForm = ({
	isOpenTemplateModal,
	actionType,
	submitStageTemplate,
	onClose,
	template
}: {
	isOpenTemplateModal: boolean;
	actionType: ISubmitStageTemplateArgs['actionType'];
	submitStageTemplate: (args: ISubmitStageTemplateArgs) => Promise<void>;
	onClose: () => void;
	template?: IStageTemplate;
}): {
	methods: UseFormReturn<IStageTemplateFormValues>;
	stageBuilderTemplateInputSchema: ReturnType<typeof getStageBuilderTemplateInputSchema>;
	onSubmit: (values: IStageTemplateFormValues) => Promise<void>;
} => {
	const t = useTranslations('stages_builder');
	const stageBuilderTemplateInputSchema = getStageBuilderTemplateInputSchema({t});
	const methods = useZodForm<IStageTemplateFormValues>({
		inputSchema: stageBuilderTemplateInputSchema
	});
	const {reset} = methods;

	useEffect(() => {
		if (!isOpenTemplateModal) return;

		// Reset form to empty values for both create and copy modes
		reset({
			translations: {
				AR: {
					name: ''
				},
				EN: {
					name: ''
				}
			}
		});
	}, [isOpenTemplateModal, reset]);

	const onSubmit = async (values: IStageTemplateFormValues) => {
		const name = getFieldTranslation({field: values, locale: LANGUAGES.en.abbreviation});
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
		stageBuilderTemplateInputSchema,
		onSubmit
	};
};
