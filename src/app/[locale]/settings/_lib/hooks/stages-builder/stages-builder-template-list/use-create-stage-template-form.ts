import {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {UseFormReturn} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {IStageTemplateFormValues} from '@settings/_lib/models/stages-builder/stage.interface';
import {getStageBuilderTemplateInputSchema} from '@settings/_lib/utils/stages-builder/stages-builder-schema';

export const useCreateStageTemplateForm = ({
	isOpenTemplateModal
}: {
	isOpenTemplateModal: boolean;
}): {
	methods: UseFormReturn<IStageTemplateFormValues>;
	stageBuilderTemplateInputSchema: ReturnType<typeof getStageBuilderTemplateInputSchema>;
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

	return {
		methods,
		stageBuilderTemplateInputSchema
	};
};
