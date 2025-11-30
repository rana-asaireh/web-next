'use client';

import React, {useEffect} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {FormProvider} from 'react-hook-form';
import {
	Flex,
	Group,
	ScrollArea,
	SimpleGrid,
	Text,
	Typography
} from '@mantine/core';
import {KbButton, KbCopy, KbError, KbInputsRenderer} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useRoutingDocumentForm} from '@settings/_lib/hooks/routing-docs/use-routing-document-form';
import {useLocale, useTranslations} from 'next-intl';
import PreviewContentModal from '@settings/_lib/components/offer-settings/preview-content-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {
	getBackButtonSchema,
	getPreviewButtonSchema,
	getRoutingDocumentFormSchema,
	getSubmitButtonSchema
} from '@settings/_lib/utils/routing-document-schema';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IRoutingDocumentForm} from '@settings/_lib/models/routing-docs.interface';

export const RoutingDocumentForm = ({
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
		closePreviewModalContent,
		error
	} = useRoutingDocumentForm({id});
	const t = useTranslations('routing_docs');
	const local = useLocale() as LANGUAGES_ABBREVIATION;

	const inputSchema = getRoutingDocumentFormSchema({t});
	const methods = useZodForm<IRoutingDocumentForm>({inputSchema});
	const {name, content} = methods.watch();
	useEffect(() => {
		if (selectedDoc) {
			prepareFormData(selectedDoc, local, '');
			methods.reset(selectedDoc);
			methods.clearErrors();
		}
	}, [selectedDoc, methods, local]);

	return (
		<>
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form
						onSubmit={methods.handleSubmit(
							onSubmit,
							handleFormErrors
						)}
					>
						<SimpleGrid spacing="sm">
							<KbInputsRenderer inputSchema={inputSchema[0]} />
							<Typography>{t('list_of_variables')}</Typography>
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
											bg={'var(--mantine-border-light)'}
											c="misc.4"
										/>
									))}
								</Flex>
							</ScrollArea>
							<KbInputsRenderer inputSchema={inputSchema[1]} />
						</SimpleGrid>

						<Group justify="flex-end" mt="md">
							<KbButton
								schema={getBackButtonSchema({t})}
								onClick={goBack}
							/>
							<KbButton
								schema={getPreviewButtonSchema({
									t,
									disabled: !methods.formState.isValid
								})}
								onClick={openPreviewModalContent}
							/>

							<KbProtected
								{...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}
							>
								<KbButton
									schema={getSubmitButtonSchema({
										disabled: !methods.formState.isDirty,
										submitLabel,
										isSubmitLoading
									})}
								/>
							</KbProtected>
						</Group>
						{error?.message && (
							<KbError>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>
									{error?.message}
								</Text>
							</KbError>
						)}
					</form>
				</FormProvider>
			</KbListPrimaryCard>
			<PreviewContentModal
				previewTitle={t('preview')}
				previewContent={content || ''}
				isPreviewModalContentOpened={isPreviewModalContentOpened}
				closePreviewModalContent={closePreviewModalContent}
				previewDocName={name || ''}
			/>
		</>
	);
};
