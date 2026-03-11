'use client';

import {ReactNode} from 'react';
import {Box, Grid, Stack, Text} from '@mantine/core';
import {IconPlus, IconTrash} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer, KbCardActionButton, KbButton, InputSchema} from '@bloovo/web-core/ui';
import useSubscriptionExpiryContactEmails from '../../hooks/subscription-expiry/use-subscription-expiry-contact-emails';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const SubscriptionExpiryContactEmails = ({contactEmailsSchema}: {contactEmailsSchema: InputSchema}): ReactNode => {
	const t = useTranslations('subscription_expiry');
	const renderedSchemaFields = contactEmailsSchema?.children?.length ? contactEmailsSchema?.children : [];
	const {fields, handleAddEmail, handleRemoveEmail, getFieldArray} = useSubscriptionExpiryContactEmails();

	return (
		<Stack gap="md">
			<Text fw="bold"> {t('contact_emails')}</Text>
			<Grid gutter="md">
				{fields.map((field, index) => {
					return (
						<Grid.Col span={{base: 12, md: 4}} key={field.id}>
							<Grid gutter="xs">
								{renderedSchemaFields.map((schemaField, schemaIndex) => (
									<Grid.Col span="auto" key={`${field.id}-${schemaField?.name ?? schemaIndex}`}>
										<KbInputsRenderer
											inputSchema={getFieldArray({
												schema: schemaField,
												index
											})}
										/>
									</Grid.Col>
								))}
								<Grid.Col span="content">
									<KbCardActionButton
										color={LAYOUT_COLORS.DANGER_COLOR}
										icon={IconTrash}
										wrapperSize="lg"
										onClick={() => handleRemoveEmail(index)}
										disabled={fields.length === 1}
									/>
								</Grid.Col>
							</Grid>
						</Grid.Col>
					);
				})}
			</Grid>
			<Box w="fit-content">
				<KbButton
					schema={{
						label: t('add_contact_email'),
						variant: 'outline',
						leftSection: <IconPlus size={16} />,
						fullWidth: false,
						type: 'button'
					}}
					onClick={handleAddEmail}
				/>
			</Box>
		</Stack>
	);
};

export default SubscriptionExpiryContactEmails;
