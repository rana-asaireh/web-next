export interface IBulkAdminUserPayload {
	first_name?: string;
	last_name?: string;
	email?: string;
	employee_number?: string;
	mobile_number?: string;
	job_title?: string;
	roles?: string[];
	admin_org_structures?: string[];
	delegate_to?: string;
	delegate_roles?: string[];
	not_specified?: boolean;
	delegate_period_from?: string;
	delegate_period_to?: string;
}

export interface IImportAdminUserError {
	line?: number;
	message?: string;
	msg?: string;
}
