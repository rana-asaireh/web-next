import {
	IElasticResponse,
	IKbListCardItem,
	InputSchema
} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';
import {Errors} from '@bloovo/web-core/models';

export enum EAccessRequestStatus {
	REJECTED = 'rejected',
	ACCEPTED = 'accepted',
	PENDING = 'pending'
}

export interface IAdminAccessRequestItem extends IKbListCardItem {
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

export interface IAdminAccessRequestList extends IElasticResponse {
	docs: IAdminAccessRequestItem[];
	totalDocs: number;
	totalPages: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
}
export interface IAccessRequestStatusModalProps {
	opened: boolean;
	onClose: () => void;
	onSuccess: () => void;
	status: EAccessRequestStatus;
	adminAccessRequest: IAdminAccessRequestItem | null;
}
export interface IUpdateAccessRequestStatusModalProps
	extends IAccessRequestStatusModalProps {
	methods: UseFormReturn<IRejectAccessRequestStatus>;
	inputSchema: InputSchema[];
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
export interface IAdminAccessRequestsReturn {
	isLoading: boolean;
	accessRequestsList: IAdminAccessRequestList | undefined;
	canUpdateStatus: boolean;
	page: number;
	requestStatus: string;
	statusOptions: {value: EAccessRequestStatus; label: string}[];
	handleUpdateStatusClick: (
		status: EAccessRequestStatus,
		adminAccessRequest: IAdminAccessRequestItem
	) => void;
	isModalOpened: boolean;
	closeModal: () => void;
	onModalSuccess: () => void;
	selectedRequest: IAdminAccessRequestItem | null;
	selectedStatus: EAccessRequestStatus | null;
}
export interface IAdminAcceptAccessRequestsReturn {
	loading: boolean;
	error: Errors | null;
	onSubmit: (payload: IRejectAccessRequestStatusPayload) => Promise<void>;
}
