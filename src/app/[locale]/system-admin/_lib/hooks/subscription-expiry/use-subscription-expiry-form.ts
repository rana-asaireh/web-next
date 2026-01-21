import {useLocale, useTranslations} from 'next-intl';
import {UseFormReturn} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getContactEmailsSchema,
	getSubscriptionExpiryAccountManagerSchema,
	getSubscriptionExpiryDateSchema,
	getSubscriptionExpiryRolesSchema
} from '@system-admin/_lib/utils/subscription-expiry-schema';
import useSubscriptionExpiryContactEmails from './use-subscription-expiry-contact-emails';
import {
	ISubscriptionExpiry,
	ISubscriptionExpiryFormValues
} from '@system-admin/_lib/models/subscription-expiry.interface';
import {getRepeatSchema, getStartFromSchema} from '@settings/_lib/utils/reminder-schema';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const useSubscriptionExpiryForm = (): {
	methods: UseFormReturn<ISubscriptionExpiryFormValues>;
} => {
	const {settings} = useWebsiteSettings();
	const subscriptionExpiryData = (settings?.subscription_expiry as ISubscriptionExpiry) || {};

	const t = useTranslations('subscription_expiry');
	const locale = useLocale();
	const {buildContactEmailFields} = useSubscriptionExpiryContactEmails();
	const subscriptionExpiryRolesSchema = getSubscriptionExpiryRolesSchema({
		t,
		locale
	});
	const subscriptionExpiryDateSchema = getSubscriptionExpiryDateSchema({t});
	const subscriptionExpiryAccountManagerSchema = getSubscriptionExpiryAccountManagerSchema({t});
	const startFromSchema = getStartFromSchema({t});
	const repeatSchema = getRepeatSchema({t});
	const contactEmailsSchema = getContactEmailsSchema({t});
	const formSchemas = [
		subscriptionExpiryRolesSchema,
		...subscriptionExpiryDateSchema,
		contactEmailsSchema,
		...subscriptionExpiryAccountManagerSchema,
		...startFromSchema,
		...repeatSchema
	];

	const methods = useZodForm<ISubscriptionExpiryFormValues>({
		inputSchema: formSchemas,
		defaultValues: subscriptionExpiryData
			? {
					...subscriptionExpiryData,
					contact_emails: buildContactEmailFields(subscriptionExpiryData.contact_emails)
				}
			: undefined,
		validateDependencyFields: true
	});

	return {
		methods
	};
};

export default useSubscriptionExpiryForm;
