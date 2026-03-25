import {useEffect} from 'react';
import {useFieldArray} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {IUseSubscriptionExpiryContactEmails} from '@system-admin/_lib/models/subscription-expiry.interface';
import {createContactEmailField} from '@system-admin/_lib/utils/subscription-expiry-schema';

const useSubscriptionExpiryContactEmails = (): IUseSubscriptionExpiryContactEmails => {
	const {fields, append, remove} = useFieldArray({name: 'contact_emails'});

	useEffect(() => {
		if (!fields.length) {
			append(createContactEmailField());
		}
	}, []);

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

	return {
		fields,
		handleAddEmail,
		handleRemoveEmail,
		getFieldArray
	};
};

export default useSubscriptionExpiryContactEmails;
