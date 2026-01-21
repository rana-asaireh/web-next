export interface IReminderScheduleValue {
	unit: string | number;
	value: string | number;
}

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
	start_from: IReminderScheduleValue;
	frequency: IReminderScheduleValue;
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
	start_from: IReminderScheduleValue;
	frequency: IReminderScheduleValue;
}

export const createContactEmailField = (value = ''): IContactEmailFormValue => ({
	value
});
