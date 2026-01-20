import React, {useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';
import {KbButton, KbInputsRenderer, KbCopy} from '@bloovo/web-core/ui';
import {Flex, Group, ScrollArea, SimpleGrid, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useEvaluationFormLayoutForm} from '@/app/[locale]/settings/_lib/components/evaluation-form/layout/hooks/use-evaluation-form-layout-form';
import {
	ICreateEvaluationFormLayoutProps,
	IEvaluationFormLayoutForm
} from '@settings/_lib/models/evaluation-form-layouts-interface';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {useScreen} from '@bloovo/web-core/hooks';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useDisclosure} from '@mantine/hooks';
import {EvaluationFormLayoutPreviewModal} from './evaluation-form-layout-preview-modal';
import {getEvaluationFormLayoutsSchema} from '../../../utils/evaluation-form-layout-schema';
import {EVALUATION_FORM_ROUTES} from '../../../constants/routes.constants';

export const EvaluationFormLayoutSubmitForm = ({
	id,
	title = '',
	submitLabel = ''
}: ICreateEvaluationFormLayoutProps): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const {onSubmit, variables, isSubmitLoading, selectedLayout} = useEvaluationFormLayoutForm({
		id
	});
	const {isMediumScreen} = useScreen();
	const evaluationFormInputsSchema = getEvaluationFormLayoutsSchema({t});

	const methods = useZodForm<IEvaluationFormLayoutForm>({inputSchema: evaluationFormInputsSchema});
	const [isPreviewOpened, {open: openPreview, close: closePreview}] = useDisclosure(false);
	const [previewContent, setPreviewContent] = useState('');
	const handleOpenPreview = () => {
		setPreviewContent(methods.getValues('content') || '');
		openPreview();
	};

	useEffect(() => {
		const {name, content, active} = selectedLayout || {};
		methods.reset({
			name,
			content,
			active
		});
	}, [selectedLayout, methods]);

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
												/>
											))}
										</Flex>
									</ScrollArea>
								</>
							)}
							<Text size="md">{t('evaluation_form_layout')}</Text>
							<KbInputsRenderer inputSchema={evaluationFormInputsSchema[2]} />
						</SimpleGrid>
						<Group justify="flex-end" mt="md">
							<KbButton
								schema={{
									label: t('preview'),
									type: 'button',
									variant: 'outline',
									fullWidth: isMediumScreen
								}}
								onClick={handleOpenPreview}
							/>
							<KbButton
								schema={{
									label: submitLabel,
									type: 'submit',
									fullWidth: isMediumScreen,
									loading: isSubmitLoading,
									disabled: isSubmitLoading
								}}
							/>
						</Group>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
			<EvaluationFormLayoutPreviewModal
				opened={isPreviewOpened}
				onClose={closePreview}
				content={previewContent}
			/>
		</Flex>
	);
};
