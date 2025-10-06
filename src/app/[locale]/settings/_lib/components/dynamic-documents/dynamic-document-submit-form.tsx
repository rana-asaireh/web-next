import React, {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {KbButton, KbInputsRenderer, KbCopy} from '@bloovo/web-core/ui';
import {Flex, Group, ScrollArea, SimpleGrid, Typography} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useDynamicDocumentForm} from '@settings/_lib/hooks/use-dynamic-document-form';
import {
	ICreateDynamicDocumentProps,
	IDynamicDocumentForm
} from '@settings/_lib/models/dynamic-documents-interface';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {useScreen} from '@bloovo/web-core/hooks';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

export const DynamicDocumentSubmitForm = ({
	id
}: ICreateDynamicDocumentProps): React.ReactElement => {
	const t = useTranslations('dynamic_document');
	const {
		onSubmit,
		inputSchema,
		variables,
		isSubmitLoading,
		selectedDoc,
		title,
		submitLabel
	} = useDynamicDocumentForm({id});
	const {isMediumScreen} = useScreen();
	const methods = useZodForm<IDynamicDocumentForm>({inputSchema});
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
		<Flex direction="column">
			<KbBackWithTitle title={title} withBack />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit)}>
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
									{variables?.map(
										({name}: {name: string}) => (
											<KbCopy
												key={name}
												variable={`\${${name}}`}
												align="center"
												size="md"
												radius={4}
												fullWidth
												mih={10}
												bg={
													'var(--mantine-border-light)'
												}
												c="misc.4"
											/>
										)
									)}
								</Flex>
							</ScrollArea>
							<KbInputsRenderer inputSchema={inputSchema[1]} />
						</SimpleGrid>
						<KbProtected
							{...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}
						>
							<Group justify="flex-end" mt="md">
								<KbButton
									schema={{
										label: submitLabel,
										type: 'submit',
										fullWidth: isMediumScreen,
										loading: isSubmitLoading,
										disabled:
											(!methods.formState.isValid ||
												!methods.formState.isDirty) &&
											isSubmitLoading
									}}
								/>
							</Group>
						</KbProtected>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</Flex>
	);
};
