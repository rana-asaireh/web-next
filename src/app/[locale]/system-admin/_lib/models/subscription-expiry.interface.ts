import {InputSchema} from '@bloovo/web-core/ui';
import {FieldArrayWithId, FieldValues} from 'react-hook-form';

export interface IAccountManagerDetails {
	name: string;
	email: string;
	phone: string;
}

export interface ISubscriptionExpiryPayload {
	enable_expired_system: boolean;
	start_date: string;
	end_date: string;
	notification_enabled: boolean;
	roles: string[];
	contact_emails: string[];
	days_after_expiry: number;
	account_manager: IAccountManagerDetails;
}

export type ISubscriptionExpiry = ISubscriptionExpiryPayload;

export interface IContactEmailFormValue {
	value: string;
}

export interface ISubscriptionExpiryFormValues {
	enable_expired_system: boolean;
	notification_enabled: boolean;
	roles: string[];
	contact_emails: IContactEmailFormValue[];
	start_date: string;
	end_date: string;
	days_after_expiry: number;
	account_manager: IAccountManagerDetails;
}

export interface IUseSubscriptionExpiryContactEmails {
	fields: FieldArrayWithId<FieldValues, string, 'id'>[];
	handleAddEmail: () => void;
	handleRemoveEmail: (index: number) => void;
	getFieldArray: ({schema, index}: {schema: InputSchema; index: number}) => InputSchema;
	buildContactEmailFields: (
		emails?: ISubscriptionExpiryPayload['contact_emails']
	) => ISubscriptionExpiryFormValues['contact_emails'];
}
