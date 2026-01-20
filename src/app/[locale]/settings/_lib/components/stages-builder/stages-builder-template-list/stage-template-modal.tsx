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
import {showSuccessToast} from '@bloovo/web-core/utils';
import {IStageTemplateModalProps, IStageTemplateFormValues} from '@settings/_lib/models/stages-builder/stage.interface';
import {getInputSchema, getModalSchema} from '@settings/_lib/constants/stages-builder/stages.schema';

export const StageTemplateModal = ({state, onClose}: IStageTemplateModalProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {template, isOpen} = state;
	const {isLoading, stageActions} = useStageTemplateActions();
	const methods = useZodForm<IStageTemplateFormValues>({
		inputSchema: getInputSchema(t),
		defaultValues: {
			translations: {
				AR: {
					name: template?.translations?.AR?.name ?? ''
				},
				EN: {
					name: template?.translations?.EN?.name ?? ''
				}
			}
		}
	});
	const {handleSubmit, reset} = methods;

	useEffect(() => {
		if (isOpen) {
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
		}
	}, [isOpen, template, reset]);

	const onSubmit = async (values: IStageTemplateFormValues) => {
		const {translations} = values;
		// Use EN name as primary name, fallback to AR if EN is empty
		const name = translations?.EN?.name || translations?.AR?.name || '';
		const payload = {
			name,
			translations: {
				AR: {
					name: translations?.AR?.name || ''
				},
				EN: {
					name: translations?.EN?.name || ''
				}
			}
		};
		const actions = stageActions({id: template?._id});
		await actions.create(payload);
		showSuccessToast({
			message: t('template_created_msg')
		});
		onClose();
		reset();
	};

	return (
		<KbModal
			modalSchema={getModalSchema(t)}
			opened={isOpen}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoading}
		>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
					<Stack gap="md">
						{getInputSchema(t).map((schema) => (
							<KbInputsRenderer key={schema.name} inputSchema={schema} />
						))}
					</Stack>
				</form>
			</FormProvider>
		</KbModal>
	);
};
