import {useEffect} from 'react';
import {useFieldArray} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {
	ISubscriptionExpiryFormValues,
	ISubscriptionExpiryPayload,
	IUseSubscriptionExpiryContactEmails
} from '@system-admin/_lib/models/subscription-expiry.interface';
import {createContactEmailField} from '../../utils/subscription-expiry-schema';

const useSubscriptionExpiryContactEmails = (): IUseSubscriptionExpiryContactEmails => {
	const {fields, append, remove} = useFieldArray({name: 'contact_emails'});

	useEffect(() => {
		if (!fields.length) {
			append(createContactEmailField());
		}
	}, [append, fields.length]);

	const handleAddEmail = (): void => {
		append(createContactEmailField());
	};

	const handleRemoveEmail = (index: number): void => {
		remove(index);
	};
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

	return {
		fields,
		handleAddEmail,
		handleRemoveEmail,
		getFieldArray,
		buildContactEmailFields
	};
};

export default useSubscriptionExpiryContactEmails;
