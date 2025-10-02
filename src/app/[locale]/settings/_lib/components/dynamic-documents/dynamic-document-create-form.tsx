import React, {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {
	KbButton,
	KbInputsRenderer,
	KbCopy,
	KbListPrimaryCard
} from '@bloovo/web-core/ui';
import {Flex, Group, ScrollArea, Typography} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useDynamicDocumentForm} from '@settings/_lib/hooks/use-dynamic-document-form';
import {
	ICreateDynamicDocumentProps,
	IDynamicDocumentForm
} from '@settings/_lib/models/dynamic-documents-interface';
import {KbTitle} from '@core-adapter/_lib/components/kb-title/kb-title';
import {useScreen} from '@bloovo/web-core/hooks';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

export const DynamicDocumentCreateUpdateForm = ({
	id
}: ICreateDynamicDocumentProps): React.ReactElement => {
	const t = useTranslations('dynamic_document');
	const {
		onSubmit,
		inputSchema,
		variables,
		createUpdateIsLoading,
		selectedDoc,
		title,
		submitLabel
	} = useDynamicDocumentForm({id});
	const {isMediumScreen} = useScreen();
	const methods = useZodForm<IDynamicDocumentForm>({inputSchema});
	useEffect(() => {
		if (selectedDoc) {
			methods.reset({
				name: selectedDoc?.name,
				content: selectedDoc.content
			});
		}
	}, [selectedDoc, methods]);

	return (
		<Flex direction={'column'}>
			<KbTitle title={title} withBack />
			<KbListPrimaryCard
				schema={{
					withBorder: false,
					p: 'lg'
				}}
			>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit)}>
						<Flex direction="column" gap={'sm'}>
							<KbInputsRenderer inputSchema={inputSchema[0]} />
							<Typography>{t('list_of_variables')}</Typography>
							<ScrollArea
								h="200px"
								type="auto"
								dir="vertical"
								scrollbarSize="7px"
							>
								<Flex direction="row" wrap="wrap" gap="sm">
									{variables?.map(
										({name}: {name: string}) => (
											<KbCopy
												key={name}
												variable={`\${${name}}`}
												align={'center'}
												size={'md'}
												radius={4}
												fullWidth
												mih={10}
												bg={
													'var(--mantine-border-light)'
												}
											/>
										)
									)}
								</Flex>
							</ScrollArea>
							<KbInputsRenderer inputSchema={inputSchema[1]} />
						</Flex>
						<Group justify="flex-end" mt="md">
							<KbButton
								schema={{
									label: submitLabel,
									type: 'submit',
									fullWidth: isMediumScreen,
									loading: createUpdateIsLoading,
									disabled:
										!methods.formState.isValid ||
										!methods.formState.isDirty
								}}
							/>
						</Group>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</Flex>
	);
};
