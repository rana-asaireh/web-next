'use client';

import React, {useState} from 'react';
import {useTranslations} from 'next-intl';
import {KbButton, KbInputsRenderer, KbCopy} from '@bloovo/web-core/ui';
import {Flex, ScrollArea, SimpleGrid, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useEvaluationFormLayoutForm} from '@settings/_lib/components/evaluation-form/layout/hooks/use-evaluation-form-layout-form';
import {
	ICreateEvaluationFormLayoutProps,
	IEvaluationFormLayoutForm
} from '@settings/_lib/models/evaluation-form.interface';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useDisclosure} from '@mantine/hooks';
import {EvaluationFormPreviewModal} from '@settings/_lib/components/evaluation-form/evaluation-form-preview-modal';
import {getEvaluationFormLayoutsSchema} from '@settings/_lib/utils/evaluation-form-layout-schema';
import {EVALUATION_FORM_ROUTES} from '@settings/_lib/constants/routes.constants';
import {EVALUATION_FORM_VARIABLES} from '@settings/_lib/constants/evaluation-form.constant';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';

export const EvaluationFormLayoutSubmitForm = ({
	id,
	title = '',
	submitLabel = ''
}: ICreateEvaluationFormLayoutProps): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const variables: string[] = EVALUATION_FORM_VARIABLES;
	const evaluationFormInputsSchema = getEvaluationFormLayoutsSchema({t});
	const methods = useZodForm<IEvaluationFormLayoutForm>({inputSchema: evaluationFormInputsSchema});
	const {onSubmit, isSubmitLoading} = useEvaluationFormLayoutForm({
		id,
		methods
	});
	const [isPreviewOpened, {open: openPreview, close: closePreview}] = useDisclosure(false);
	const [previewContent, setPreviewContent] = useState('');
	const handleOpenPreview = () => {
		setPreviewContent(methods.getValues('content') || '');
		openPreview();
	};

	return (
		<Flex direction="column">
			<KbBackWithTitle title={title} withBack route={EVALUATION_FORM_ROUTES.LAYOUT} withLocale />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<SimpleGrid spacing="sm">
							<KbInputsRenderer inputSchema={evaluationFormInputsSchema[0]} />
							<KbInputsRenderer inputSchema={evaluationFormInputsSchema[1]} />
							{variables?.length && (
								<>
									<Text fw={500}>{t('list_of_variables')}</Text>
									<ScrollArea h="100px" type="auto" scrollbarSize="7px">
										<Flex direction="row" wrap="wrap" gap="sm">
											{variables?.map((name: string) => (
												<KbCopy
													key={name}
													variable={name}
													align="center"
													size="md"
													radius={4}
													mih={10}
													bg={'var(--mantine-border-light)'}
													c="misc.4"
													style={{direction: 'ltr'}}
												/>
											))}
										</Flex>
									</ScrollArea>
								</>
							)}
							<Text size="md">{t('evaluation_form_layout')}</Text>
							<KbInputsRenderer inputSchema={evaluationFormInputsSchema[2]} />
						</SimpleGrid>
						<Flex justify="flex-end" gap="sm" mt="md">
							<KbFormButtonWrapper>
								<KbButton
									schema={{
										label: t('preview'),
										type: 'button',
										variant: 'outline'
									}}
									onClick={handleOpenPreview}
								/>
							</KbFormButtonWrapper>
							<KbFormButtonWrapper>
								<KbButton
									schema={{
										label: submitLabel,
										type: 'submit',
										loading: isSubmitLoading,
										disabled: isSubmitLoading
									}}
								/>
							</KbFormButtonWrapper>
						</Flex>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
			<EvaluationFormPreviewModal opened={isPreviewOpened} onClose={closePreview} content={previewContent} />
		</Flex>
	);
};
