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
import {
	IStageTemplateModalProps,
	IStageTemplateFormValues,
	IStageTemplate
} from '@settings/_lib/models/stages-builder/stage.interface';
import {
	getStageTemplateENInputSchema,
	getStageTemplateARInputSchema,
	getModalStageTemplateSchema
} from '@settings/_lib/constants/stages-builder/stages.schema';

export const StageTemplateModal = ({
	isOpenTemplateModal,
	onClose,
	template
}: IStageTemplateModalProps & {template?: IStageTemplate}): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const isEditMode = isOpenTemplateModal;
	const {isLoadingSubmitStageTemplate, submitStageTemplate} = useStageTemplateActions();
	const enSchema = getStageTemplateENInputSchema({t});
	const arSchema = getStageTemplateARInputSchema({t});
	const methods = useZodForm<IStageTemplateFormValues>({
		inputSchema: [enSchema, arSchema],
		defaultValues: {
			translations: {
				EN: {name: template?.translations?.EN?.name ?? ''},
				AR: {name: template?.translations?.AR?.name ?? ''}
			}
		}
	});
	const {handleSubmit, reset} = methods;

	useEffect(() => {
		if (!isOpenTemplateModal) return;
		reset({
			translations: {
				AR: {
					name: template?.translations?.AR?.name ?? ''
				},
				EN: {
					name: template?.translations?.EN?.name ?? ''
				}
			}
		});
	}, [isOpenTemplateModal, isEditMode, template, reset]);

	const onSubmit = async (values: IStageTemplateFormValues) => {
		const name = values.translations.EN.name || values.translations.AR.name;
		await submitStageTemplate({
			actionType: 'create',
			payload: {
				...values,
				name
			},
			closeModal: onClose,
			resetForm: reset
		});
	};

	return (
		<KbModal
			modalSchema={getModalStageTemplateSchema(t)}
			opened={isOpenTemplateModal}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoadingSubmitStageTemplate}
		>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
					<Stack gap="md">
						<KbInputsRenderer inputSchema={enSchema} />
						<KbInputsRenderer inputSchema={arSchema} />
					</Stack>
				</form>
			</FormProvider>
		</KbModal>
	);
};
