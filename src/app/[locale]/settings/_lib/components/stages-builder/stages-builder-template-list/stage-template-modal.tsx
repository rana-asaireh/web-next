'use client';

import React, {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {IKbModalSchema, KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useStageActions} from '@/app/[locale]/settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-actions';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';
import {showSuccessToast} from '@bloovo/web-core/utils';

interface IStageTemplateModalProps {
	state: {
		isOpen: boolean;
		template?: IStageTemplate;
	};
	onClose: () => void;
}

interface IStageTemplateFormValues {
	translations: {
		AR: {
			name: string;
		};
		EN: {
			name: string;
		};
	};
}

export const StageTemplateModal = ({state, onClose}: IStageTemplateModalProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {template, isOpen} = state;
	const {isLoading, stageActions} = useStageActions();

	const inputSchema: InputSchema[] = [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'translations.EN.name',
			label: t('template_en_name'),
			placeholder: t('template_en_name'),
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'translations.AR.name',
			label: t('template_ar_name'),
			placeholder: t('template_ar_name'),
			validations: [
				{
					rule: 'required'
				}
			]
		}
	];

	const methods = useZodForm<IStageTemplateFormValues>({
		inputSchema,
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

	const modalSchema: IKbModalSchema = {
		title: t('create_new'),
		type: 'submit',
		closeIcon: true,
		closeLabel: t('close'),
		submitLabel: t('submit')
	};

	return (
		<KbModal
			modalSchema={modalSchema}
			opened={isOpen}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoading}
		>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
					<Stack gap="md">
						{inputSchema.map((schema) => (
							<KbInputsRenderer key={schema.name} inputSchema={schema} />
						))}
					</Stack>
				</form>
			</FormProvider>
		</KbModal>
	);
};
