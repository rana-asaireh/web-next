'use client';

import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import SubscriptionExpiryNotificationSettings from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-notification-settings';
import SubscriptionExpiryContactEmails from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-contact-email';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Divider, Stack, Text, Group} from '@mantine/core';
import SubscriptionExpiryDate from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-date';
import SubscriptionExpiryReminder from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-reminder';
import {getSubmitButtonSchema} from '@system-admin/_lib/utils/subscription-expiry-schema';
import {useTranslations} from 'next-intl';
import {
	ISubscriptionExpiryPayload,
	ISubscriptionExpiryFormValues
} from '@system-admin/_lib/models/subscription-expiry.interface';
import {KbButton, KbError} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useSubscriptionExpiry} from '@system-admin/_lib/hooks/subscription-expiry/use-subscription-expiry';
import useSubscriptionExpiryForm from '@system-admin/_lib/hooks/subscription-expiry/use-subscription-expiry-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import SubscriptionExpiryAccountManager from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-account-manager';
import SubscriptionExpiryRepeatReminder from '@system-admin/_lib/components/subscription-expiry/subscription-expiry-repeat-reminder';

const SubscriptionExpiryWrapper = (): ReactNode => {
	const {data, onSubmit, isLoading, error} = useSubscriptionExpiry();
	const t = useTranslations('subscription_expiry');
	const {methods} = useSubscriptionExpiryForm(data);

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
					<Stack w={{lg: '60%'}} gap="md">
						<SubscriptionExpiryNotificationSettings />
						<Divider />
						<SubscriptionExpiryDate />
						<Divider />
						<SubscriptionExpiryContactEmails />
						<Divider />
						<SubscriptionExpiryAccountManager />
						<Divider />
						<SubscriptionExpiryReminder />
						<SubscriptionExpiryRepeatReminder />
						{error?.message && (
							<KbError>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
							</KbError>
						)}
					</Stack>
				</KbListPrimaryCard>
				<Group justify="flex-end" mt="md">
					<KbButton
						schema={getSubmitButtonSchema({
							disabled: false,
							submitLabel: t('update'),
							isLoading
						})}
					/>
				</Group>
			</form>
		</FormProvider>
	);
};

export default SubscriptionExpiryWrapper;
