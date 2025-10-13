import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	IElasticResponse,
	IKbListSecondaryCardActions
} from '@bloovo/web-core/ui';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export interface IDropdownListItem {
	_id: string;
	name: string;
	value: string;
	job_seeker?: string;
}

export interface IUser {
	_id: string;
	first_name: string;
	last_name: string;
	email: string;
}

export interface IVisaJob {
	_id: string;
	createdAt?: string;
	title?: string;
	job_title?: string;
}

export interface IVisaManagementItemGetModel {
	visa_number: number;
	visa_job: IVisaJob;
	allowed_nationality: IDropdownListItem[];
	allowed_country: IDropdownListItem;
	visa_end_date: string;
	visa_issue_date: string;
	visa_status: boolean;
	notes?: string;
	deleted: boolean;
	_id: string;
	created_at: Date;
	updated_at: Date;
	jobseeker: IUser;
}

export interface IVisaManagementList extends IElasticResponse {
	docs: IVisaManagementItemGetModel[];
}

export interface IVisaManagementActionsProps {
	visaItem: IVisaManagementItemGetModel;
	openViewDetailsModal: (visa: IVisaManagementItemGetModel) => void;
}

export interface IVisaManagementHeaderProps {
	onClickAddButton: () => void;
}

export interface IVisaManagementItemProps {
	visaItem: IVisaManagementItemGetModel;
}

export interface IVisaManagementListProps {
	visaManagementListData: IVisaManagementList | undefined;
}

export interface IVisaDetailsModalProps {
	opened: boolean;
	onClose: () => void;
	visaItem: IVisaManagementItemGetModel;
	setOpened: (opened: boolean) => void;
}

export interface IUseVisaManagementFormProps {
	visaId?: string;
}

export interface IVisaFormData {
	visa_number: string;
	visa_job: string;
	allowed_nationality: string[];
	allowed_country: string;
	visa_issue_date: string;
	visa_end_date: string;
	visa_status: string;
	notes?: string;
}

export interface IUseVisaManagement {
	loading: boolean;
	deleteVisa: (params: {
		visaId: string;
		restore?: boolean;
		t: ITranslateFunction;
	}) => Promise<void>;
	navigateToEdit: (visaId: string) => void;
	navigateToCreate: () => void;
}

export interface IUseVisaManagementProps {
	closeDeleteModal?: () => void;
	closeRestoreModal?: () => void;
}

export interface IVisaDetailItem {
	label: string;
	value: string;
}

export interface IVisaManagementModalContextType {
	showViewDetailsModal: boolean;
	selectedVisa: IVisaManagementItemGetModel | null;
	openViewDetailsModal: (visa: IVisaManagementItemGetModel) => void;
	closeViewDetailsModal: () => void;
}

export interface IExportResponse {
	fileKey: string;
}

export interface IVisaDetailsModalFooterProps {
	onClose: () => void;
}

export interface IVisaManagementModalsProps {
	showViewDetailsModal: boolean;
	selectedVisa: IVisaManagementItemGetModel | null;
	closeViewDetailsModal: () => void;
	openViewDetailsModal: (visa: IVisaManagementItemGetModel) => void;
}

// Hook interfaces moved from use-visa-management-actions.ts
export interface IUseVisaManagementActionsParams {
	visaItem: IVisaManagementItemGetModel;
}

export interface IUseVisaManagementActionsReturn {
	actionsItem: IKbListSecondaryCardActions['item'];
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	allowedUserTypes: string[];
	hasPermission: ({
		requiredPermissions
	}: {
		requiredPermissions: string[];
	}) => boolean;
	isAllowedUserTypeToPerformAction: ({
		userTypes
	}: {
		userTypes: string[];
	}) => boolean;
	t: ITranslateFunction;
	handleClickEdit: () => void;
	handleClickDeleteOrRestore: (
		actionType: 'delete' | 'restore'
	) => Promise<void>;
	showViewButton: boolean;
	viewDetailsPermission: IKbProtectedItem;
}
