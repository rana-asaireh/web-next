import {ITranslateFunction, IUseKbFetchResponse} from '@bloovo/web-core/models';
import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';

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
	mode: 'added' | 'removed' | 'modified';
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
	operation: 'CREATE' | 'UPDATE' | 'DELETE' | 'RESTORE' | 'EXPORT';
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
		dateToShow: string;
		moduleName: string;
		handleViewChanges: () => void;
	}[];
	tableRows: IKbTableBodyRow;
	t: ITranslateFunction;
	locale: string;
}

export interface IUseAuditLogChanges {
	selectedAuditLog: IAuditLog | null;
	isModalOpen: boolean;
	isLoading: boolean;
	openModal: (auditLog: IAuditLog) => void;
	closeModal: () => void;
	auditLogWithChanges: IAuditLog | null;
	handleViewChanges: (auditLog: IAuditLog) => void;
	setOpened: (opened: boolean) => void;
}

export interface IUseAuditLogTableProps {
	data?: IAuditLog[];
	onViewChanges?: (auditLog: IAuditLog) => void;
}

export interface IUseAuditLogsWithPagination
	extends IUseKbFetchResponse<IAuditLog[]> {
	handleNextPage: () => void;
	handlePrevPage: () => void;
	canGoNext: boolean;
	canGoPrev: boolean;
	resetPagination: () => void;
	totalDocs: number;
}
export interface IAuditLogChangesBodyProps {
	isLoading: boolean;
	modelChanges: ILogChangeItem[];
}

export interface IAuditLogChangesModalContentProps {
	modelChanges: ILogChangeItem[];
}

export interface IAuditLogChangesModalFooterProps {
	onCloseModal: () => void;
}

export interface IAuditLogChangesModalProps {
	opened: boolean;
	onClose: () => void;
	auditLog: IAuditLog | null;
	isLoading?: boolean;
	setOpened: (opened: boolean) => void;
}

export interface IAuditLogPaginationProps {
	isLoading: boolean;
	canGoNext: boolean;
	canGoPrev: boolean;
	onNext: () => void;
	onPrev: () => void;
}

export interface IAuditLogTableProps {
	data?: IAuditLog[];
	isLoading?: boolean;
	onViewChanges?: (auditLog: IAuditLog) => void;
}

export type AuditLogFieldValue =
	| string
	| Date
	| boolean
	| number
	| undefined
	| null;

export interface IAuditLogChangeMaps {
	before: {[key: string]: AuditLogFieldValue};
	after: {[key: string]: AuditLogFieldValue};
}

export type AuditLogChangeMode = 'added' | 'removed' | 'modified' | 'skip';

export interface IAuditLogTableRowProcessedData {
	auditLog: IAuditLog;
	dateToShow: string;
	moduleName: string;
	handleViewChanges: () => void;
}
