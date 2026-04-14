'use client';

import {FormProvider} from 'react-hook-form';
import SubscriptionExpiryNotificationSettings from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-notification-settings';
import SubscriptionExpiryContactEmails from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-contact-email';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Divider, Stack, Text, Group} from '@mantine/core';
import SubscriptionExpiryDate from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-date';
import {getSubmitButtonSchema} from '@system-admin/_lib/utils/subscription-expiry-schema';
import {useTranslations} from 'next-intl';
import {
	ISubscriptionExpiryPayload,
	ISubscriptionExpiryFormValues
} from '@system-admin/_lib/models/subscription-expiry.interface';
import {KbButton, KbError} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useSubscriptionExpiry} from '@system-admin/_lib/hooks/subscription-expiry/use-subscription-expiry';
import useSubscriptionExpiryFormSubmit from '@system-admin/_lib/hooks/subscription-expiry/use-subscription-expiry-form-submit';
import {handleFormErrors} from '@bloovo/web-core/error';
import SubscriptionExpiryAccountManager from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-account-manager';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';

const SubscriptionExpiryPage = (): React.ReactElement => {
	const {onSubmit, isLoading, error} = useSubscriptionExpiry();
	const t = useTranslations('subscription_expiry');
	const {
		methods,
		subscriptionExpiryRolesSchema,
		subscriptionExpiryDateSchema,
		contactEmailsSchema,
		subscriptionExpiryAccountManagerSchema
	} = useSubscriptionExpiryFormSubmit();

	const handleFormSubmit = async (values: ISubscriptionExpiryFormValues): Promise<void> => {
		const payload: ISubscriptionExpiryPayload = {
			...values,
			contact_emails: values.contact_emails.map((contact) => contact.value),
			account_manager: {
				...values.account_manager
			}
		};
		await onSubmit(payload);
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(handleFormSubmit, handleFormErrors)}>
				<KbListPrimaryCard>
					<Stack w={{xxl: '70%'}} gap="md">
						<SubscriptionExpiryNotificationSettings
							subscriptionExpiryRolesSchema={subscriptionExpiryRolesSchema}
						/>
						<Divider />
						<SubscriptionExpiryDate subscriptionExpiryDateSchema={subscriptionExpiryDateSchema} />
						<Divider />
						<SubscriptionExpiryContactEmails contactEmailsSchema={contactEmailsSchema} />
						<Divider />
						<SubscriptionExpiryAccountManager
							subscriptionExpiryAccountManagerSchema={subscriptionExpiryAccountManagerSchema}
						/>
						{error?.message && (
							<KbError>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
							</KbError>
						)}
					</Stack>
				</KbListPrimaryCard>
				<Group justify="flex-end" mt="md">
					<KbFormButtonWrapper>
						<KbButton
							schema={getSubmitButtonSchema({
								disabled: false,
								submitLabel: t('update'),
								isLoading
							})}
						/>
					</KbFormButtonWrapper>
				</Group>
			</form>
		</FormProvider>
	);
};
export default SubscriptionExpiryPage;
