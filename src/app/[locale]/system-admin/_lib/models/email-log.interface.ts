import type {Errors} from '@bloovo/web-core/models';
import {IElasticResponse} from '@bloovo/web-core/ui';

export interface IEmailLogUser {
	_id?: string;
	full_name?: string;
}

export interface IEmailLog {
	_id: string;
	subject: string;
	email: string;
	status: string;
	template: string;
	user?: IEmailLogUser;
	sent_at?: string;
	sentAt?: string;
}

export interface IEmailLogList extends IElasticResponse {
	docs: IEmailLog[];
}

export interface IGetEmailLogTableRowSchemaProps {
	emailLogs: IEmailLog[];
	t: (key: string) => string;
	locale: string;
}

export interface IEmailLogDetailsModalProps {
	subject: string;
	templateHtml: string;
	opened: boolean;
	onClose: () => void;
}

export interface IUseEmailLogsReturn {
	emailLogsData: IEmailLogList | undefined;
	isLoadingEmailLogs: boolean;
	emailLogsError: Errors | null;
}
