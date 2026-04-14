import {useLocale, useTranslations} from 'next-intl';
import {UseFormReturn} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	buildContactEmailFields,
	getContactEmailsSchema,
	getSubscriptionExpiryAccountManagerSchema,
	getSubscriptionExpiryDateSchema,
	getSubscriptionExpiryRolesSchema
} from '@system-admin/_lib/utils/subscription-expiry-schema';
import {
	ISubscriptionExpiry,
	ISubscriptionExpiryFormValues
} from '@system-admin/_lib/models/subscription-expiry.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {InputSchema} from '@bloovo/web-core/ui';

export const useSubscriptionExpiryFormSubmit = (): {
	methods: UseFormReturn<ISubscriptionExpiryFormValues>;
	subscriptionExpiryRolesSchema: InputSchema;
	subscriptionExpiryDateSchema: InputSchema[];
	contactEmailsSchema: InputSchema;
	subscriptionExpiryAccountManagerSchema: InputSchema[];
} => {
	const t = useTranslations('subscription_expiry');
	const locale = useLocale();
	const {settings} = useWebsiteSettings();
	const subscriptionExpiryData = (settings?.subscription_expiry as ISubscriptionExpiry) || {};
	const baseDate = subscriptionExpiryData?.start_date ?? undefined;
	const subscriptionExpiryRolesSchema = getSubscriptionExpiryRolesSchema({
		t,
		locale
	});
	const subscriptionExpiryDateSchema = getSubscriptionExpiryDateSchema({t, baseDate});
	const subscriptionExpiryAccountManagerSchema = getSubscriptionExpiryAccountManagerSchema({t});
	const contactEmailsSchema = getContactEmailsSchema({t});
	const methods = useZodForm<ISubscriptionExpiryFormValues>({
		inputSchema: [
			subscriptionExpiryRolesSchema,
			...subscriptionExpiryDateSchema,
			contactEmailsSchema,
			...subscriptionExpiryAccountManagerSchema
		],
		defaultValues: subscriptionExpiryData
			? {
					...subscriptionExpiryData,
					contact_emails: buildContactEmailFields(subscriptionExpiryData.contact_emails)
				}
			: undefined,
		validateDependencyFields: true
	});

	return {
		subscriptionExpiryRolesSchema,
		subscriptionExpiryDateSchema,
		contactEmailsSchema,
		subscriptionExpiryAccountManagerSchema,
		methods
	};
};

export default useSubscriptionExpiryFormSubmit;
