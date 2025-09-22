import {InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';

export enum EAccessRequestStatus {
	REJECTED = 'rejected',
	ACCEPTED = 'accepted',
	PENDING = 'pending'
}

export interface IAdminAccessRequestItem {
	_id: string;
	admin: {
		_id: string;
		full_name: string;
		avatar: string;
		email: string;
	};
	company: {
		_id: string;
		name: string;
	};
	status: {status: EAccessRequestStatus; reason: string | null};
	created_at: Date;
}

export interface IAdminAccessRequestList {
	docs: IAdminAccessRequestItem[];
	totalDocs: number;
	limit: number;
	page: number;
	totalPages: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
}
export interface IUpdateAccessRequestStatusModalProps {
	opened: boolean;
	onClose: () => void;
	onSuccess: () => void;
	status: EAccessRequestStatus;
	adminAccessRequest: IAdminAccessRequestItem | null;
	methods: UseFormReturn<IRejectAccessRequestStatus>;
	inputSchema: InputSchema[];
}
export interface IAccessRequestStatusModalProps {
	opened: boolean;
	onClose: () => void;
	onSuccess: () => void;
	status: EAccessRequestStatus;
	adminAccessRequest: IAdminAccessRequestItem | null;
}
export interface IRejectAccessRequestStatus {
	reason: string;
	roles?: string[];
}
export interface IRejectAccessRequestStatusPayload {
	reason: string;
	_id: string;
	status: EAccessRequestStatus;
	roles?: string[];
}
export interface IAdminAccessRequestsCardProps {
	item: IAdminAccessRequestItem;
	canUpdateStatus: boolean;
	handleUpdateStatusClick: (
		status: EAccessRequestStatus,
		adminAccessRequest: IAdminAccessRequestItem
	) => void;
}
