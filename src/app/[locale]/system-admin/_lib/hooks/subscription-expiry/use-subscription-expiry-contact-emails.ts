import {InputSchema} from '@bloovo/web-core/ui';
import {
	ISubscriptionExpiryFormValues,
	ISubscriptionExpiryPayload,
	createContactEmailField
} from '@system-admin/_lib/models/subscription-expiry.interface';

const useSubscriptionExpiryContactEmails = (): {
	getFieldArray: ({schema, index}: {schema: InputSchema; index: number}) => InputSchema;
	buildContactEmailFields: (
		emails?: ISubscriptionExpiryPayload['contact_emails']
	) => ISubscriptionExpiryFormValues['contact_emails'];
} => {
	const getFieldArray = ({schema, index}: {schema: InputSchema; index: number}): InputSchema => {
		return {
			...schema,
			name: `contact_emails.${index}.${schema.name}`
		};
	};

	const buildContactEmailFields = (
		emails?: ISubscriptionExpiryPayload['contact_emails']
	): ISubscriptionExpiryFormValues['contact_emails'] => {
		return emails?.length ? emails.map((email) => createContactEmailField(email)) : [createContactEmailField()];
	};

	return {getFieldArray, buildContactEmailFields};
};

export default useSubscriptionExpiryContactEmails;
