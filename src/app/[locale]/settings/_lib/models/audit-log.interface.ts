import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbTableHead} from '@bloovo/web-core/ui';

export interface IAuditLogUser {
	_id: string;
	full_name: string;
	email: string;
	type: string;
	login_count?: number;
	last_login_date?: string;
	multi_factor_authentication_enabled?: boolean;
}

export interface IAuditLogChanges {
	before: {[key: string]: string | Date | boolean | number | undefined};
	after: {[key: string]: string | Date | boolean | number | undefined};
}

export interface ILogChangeItem {
	mode: string;
	key: string;
	indexes: string[] | undefined;
	before: string | Date | boolean | number | undefined | null;
	after: string | Date | boolean | number | undefined | null;
}

export interface IAuditLog {
	_id: string;
	object_name: string;
	object_id: string;
	report_name?: string;
	report_file?: string;
	changes: IAuditLogChanges;
	user: IAuditLogUser;
	operation: string;
	ip: string;
	created_at: Date;
	summary?: string;
}

export interface IAuditLogQueryParams {
	query?: string;
	security_change?: boolean;
	next_id?: string;
	prev_id?: string;
	module?: string;
	action_type?: string | string[];
	date_from?: string;
	date_to?: string;
}

export interface IUseAuditLogTable {
	tableHead: IKbTableHead;
	processedData: {
		auditLog: IAuditLog;
		formattedDate: string;
		moduleName: string;
		handleViewChanges: () => void;
	}[];
	t: ITranslateFunction;
	locale: string;
}
