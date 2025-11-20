import {
	IElasticResponse,
	IKbListCardItem,
	InputSchema
} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';
import {Errors} from '@bloovo/web-core/models';

export enum AccessRequestStatusEnum {
	REJECTED = 'rejected',
	ACCEPTED = 'accepted',
	PENDING = 'pending'
}

export interface IAdminAccessRequestItem extends IKbListCardItem {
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
	status: {status: AccessRequestStatusEnum; reason: string | null};
	created_at: Date;
}

export interface IAdminAccessRequestList extends IElasticResponse {
	docs: IAdminAccessRequestItem[];
}
export interface IAccessRequestStatusModalProps {
	opened: boolean;
	onClose: () => void;
	onSuccess: () => void;
	selectedRequestItem: IAdminAccessRequestItem | null;
}
export interface IUpdateAccessRequestStatusModalProps
	extends IAccessRequestStatusModalProps {
	methods: UseFormReturn<IRejectAccessRequestStatus>;
	inputSchema: InputSchema[];
	modalTitle: string;
	type: 'submit' | 'danger';
	status: AccessRequestStatusEnum;
}
export interface IRejectAccessRequestStatus {
	reason: string;
	roles?: string[];
}
export interface IRejectAccessRequestStatusPayload {
	reason: string;
	_id: string;
	status: AccessRequestStatusEnum;
	roles?: string[];
}
export interface IAdminAccessRequestsCardProps {
	item: IAdminAccessRequestItem;
	handleUpdateStatusClick: ({
		status,
		accessRequestItem
	}: IUpdateStatus) => void;
}
export interface IAdminAccessRequestsReturn {
	isLoadingList: boolean;
	accessRequestsList: IAdminAccessRequestList | undefined;
	requestStatus: string;
	statusOptions: {value: AccessRequestStatusEnum; label: string}[];
	handleUpdateStatusClick: ({
		status,
		accessRequestItem
	}: IUpdateStatus) => void;
	isModalOpened: boolean;
	closeModal: () => void;
	onModalSuccess: () => void;
	selectedRequestItem: IAdminAccessRequestItem | null;
	selectedStatus: AccessRequestStatusEnum | null;
}
export interface IAdminAcceptAccessRequestsReturn {
	isLoadingChangeStatus: boolean;
	error: Errors | null;
	onSubmitAcceptRejectStatus: ({
		payload,
		onSuccess
	}: ISubmitAcceptRejectStatus) => Promise<void>;
}
export interface ISubmitAcceptRejectStatus {
	payload: IRejectAccessRequestStatusPayload;
	onSuccess: () => void;
}
export interface IUpdateStatus {
	status: AccessRequestStatusEnum;
	accessRequestItem: IAdminAccessRequestItem;
}
export interface IRoleOption {
	_id: string;
	name: string;
}
