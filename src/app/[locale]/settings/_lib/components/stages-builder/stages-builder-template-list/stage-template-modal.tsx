'use client';

import React, {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useStageTemplateActions} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-actions';
import {IStageTemplateModalProps, IStageTemplateFormValues} from '@settings/_lib/models/stages-builder/stage.interface';
import {getStageBuilderTemplateInputSchema} from '@settings/_lib/utils/stages-builder/stages-builder-schema';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {LANGUAGES} from '@bloovo/web-core/constants';

export const StageTemplateModal = ({
	isOpenTemplateModal,
	onClose,
	template,
	actionType = 'create',
	modalTitle,
	submitLabel
}: IStageTemplateModalProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {isLoadingSubmitStageTemplate, submitStageTemplate} = useStageTemplateActions();
	const stageBuilderTemplateInputSchema = getStageBuilderTemplateInputSchema({t});
	const methods = useZodForm<IStageTemplateFormValues>({
		inputSchema: stageBuilderTemplateInputSchema,
		defaultValues: {
			translations: {
				EN: {name: ''},
				AR: {name: ''}
			}
		}
	});
	const {handleSubmit, reset} = methods;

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
			payload:
				actionType === 'copy' && template
					? {
							stage_template_id: template._id || '',
							name,
							translations: {
								EN: {name: values.translations.EN.name},
								AR: {name: values.translations.AR.name}
							}
						}
					: {...values, name},
			closeModal: onClose,
			resetForm: reset
		});
	};

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				type: 'submit',
				closeIcon: true,
				closeLabel: t('close'),
				submitLabel: submitLabel
			}}
			opened={isOpenTemplateModal}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoadingSubmitStageTemplate}
		>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
					<Stack gap="md">
						{stageBuilderTemplateInputSchema?.map((inputSchema) => {
							return <KbInputsRenderer key={inputSchema.name} inputSchema={inputSchema} />;
						})}
					</Stack>
				</form>
			</FormProvider>
		</KbModal>
	);
};
