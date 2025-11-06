import React, {useEffect} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {FormProvider} from 'react-hook-form';
import {Flex, Group, ScrollArea, SimpleGrid, Typography} from '@mantine/core';
import {KbButton, KbCopy, KbInputsRenderer} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {useScreen} from '@bloovo/web-core/hooks';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {IDynamicDocumentForm} from '@settings/_lib/models/dynamic-documents-interface';
import {UseCreateRoutingDocument} from '@settings/_lib/hooks/user-roles/use-create-routing-document';
import {getRoutingDocumentFormSchema} from '@settings/_lib/utils/routing-document-form-schema';
import {useTranslations} from 'next-intl';
import PreviewModalContentModal from '@settings/_lib/components/routing-docs/preview-modal-content-modal';
import {handleFormErrors} from '@bloovo/web-core/error';

export const CreateRoutingDocumentForm = ({
	id
}: {
	id?: string;
}): React.ReactElement => {
	const {
		variables,
		selectedDoc,
		onSubmit,
		isSubmitLoading,
		submitLabel,
		goBack,
		isPreviewModalContentOpened,
		openPreviewModalContent,
		closePreviewModalContent
	} = UseCreateRoutingDocument({id});
	const {isMediumScreen} = useScreen();
	const t = useTranslations('offer_letter.routing_docs');

	const inputSchema = getRoutingDocumentFormSchema({t});
	const methods = useZodForm<IDynamicDocumentForm>({inputSchema});
	const {name, content} = methods.watch();
	useEffect(() => {
		const {name, content} = selectedDoc || {};
		if (name && content) {
			methods.reset({
				name: name,
				content: content
			});
		}
	}, [selectedDoc, methods]);

	return (
		<>
			<Flex direction="column">
				<KbListPrimaryCard>
					<FormProvider {...methods}>
						<form
							onSubmit={methods.handleSubmit(
								onSubmit,
								handleFormErrors
							)}
						>
							<SimpleGrid spacing="sm">
								<KbInputsRenderer
									inputSchema={inputSchema[0]}
								/>
								<Typography>
									{t('list_of_variables')}
								</Typography>
								<ScrollArea
									h="200px"
									type="auto"
									dir="horizontal"
									scrollbarSize="7px"
								>
									<Flex direction="row" wrap="wrap" gap="sm">
										{variables?.map((name: string) => (
											<KbCopy
												key={name}
												variable={`\${${name}}`}
												align="center"
												size="md"
												radius={4}
												mih={10}
												bg={
													'var(--mantine-border-light)'
												}
												c="misc.4"
											/>
										))}
									</Flex>
								</ScrollArea>
								<KbInputsRenderer
									inputSchema={inputSchema[1]}
								/>
							</SimpleGrid>

							<Group justify="flex-end" mt="md">
								<KbButton
									schema={{
										label: t('cancel'),
										type: 'button',
										fullWidth: isMediumScreen
									}}
									onClick={goBack}
								/>
								<KbButton
									schema={{
										label: t('preview'),
										type: 'button',
										fullWidth: isMediumScreen,
										disabled:
											!methods.formState.isValid ||
											!methods.formState.isDirty
									}}
									onClick={openPreviewModalContent}
								/>
								<KbProtected
									{...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}
								>
									<KbButton
										schema={{
											label: submitLabel,
											type: 'submit',
											fullWidth: isMediumScreen,
											loading: isSubmitLoading,
											disabled:
												!methods.formState.isValid ||
												!methods.formState.isDirty
										}}
									/>
								</KbProtected>
							</Group>
						</form>
					</FormProvider>
				</KbListPrimaryCard>
			</Flex>
			<PreviewModalContentModal
				previewTitle={t('preview')}
				previewContent={content || ''}
				isPreviewModalContentOpened={isPreviewModalContentOpened}
				closePreviewModalContent={closePreviewModalContent}
				previewDocName={name || ''}
			/>
		</>
	);
};
