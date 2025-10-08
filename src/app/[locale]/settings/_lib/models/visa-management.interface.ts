import {ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';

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

export interface IVisaManagementItem {
	visa_number: number;
	visa_job: string;
	allowed_nationality: IDropdownListItem[];
	allowed_country: string;
	visa_end_date: string;
	visa_issue_date: string;
	visa_status: boolean;
	notes?: string;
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

export interface IVisaManagementFilters {
	page?: number;
	visa_number?: string;
	status?: string;
	limit?: number;
}

export interface IVisaManagementActionsProps {
	visaItem: IVisaManagementItemGetModel;
	openDeleteModal: (visa: IVisaManagementItemGetModel) => void;
	openRestoreModal: (visa: IVisaManagementItemGetModel) => void;
	openViewDetailsModal: (visa: IVisaManagementItemGetModel) => void;
}

export interface IVisaManagementHeaderProps {
	onClickAddButton: () => void;
}

export interface IVisaManagementItemProps {
	visaItem: IVisaManagementItemGetModel;
	openDeleteModal: (visa: IVisaManagementItemGetModel) => void;
	openRestoreModal: (visa: IVisaManagementItemGetModel) => void;
	openViewDetailsModal: (visa: IVisaManagementItemGetModel) => void;
}

export interface IVisaManagementListProps {
	visaManagementListData: IVisaManagementList | undefined;
	openDeleteModal: (visa: IVisaManagementItemGetModel) => void;
	openRestoreModal: (visa: IVisaManagementItemGetModel) => void;
	openViewDetailsModal: (visa: IVisaManagementItemGetModel) => void;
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
	showDeleteModal: boolean;
	showRestoreModal: boolean;
	showViewDetailsModal: boolean;
	selectedVisa: IVisaManagementItemGetModel | null;
	openDeleteModal: (visa: IVisaManagementItemGetModel) => void;
	openRestoreModal: (visa: IVisaManagementItemGetModel) => void;
	openViewDetailsModal: (visa: IVisaManagementItemGetModel) => void;
	closeDeleteModal: () => void;
	closeRestoreModal: () => void;
	closeViewDetailsModal: () => void;
}

export interface IVisaManagementModalProviderProps {
	children: ReactNode;
}

export interface IUseVisaExportOptions {
	searchQuery?: string;
	searchFilter?: string;
}

export interface IExportResponse {
	fileKey: string;
}

export interface IVisaDetailsModalFooterProps {
	onClose: () => void;
}

export interface IVisaManagementModalsProps {
	showDeleteModal: boolean;
	showRestoreModal: boolean;
	showViewDetailsModal: boolean;
	selectedVisa: IVisaManagementItemGetModel | null;
	closeDeleteModal: () => void;
	closeRestoreModal: () => void;
	closeViewDetailsModal: () => void;
	openDeleteModal: (visa: IVisaManagementItemGetModel) => void;
	openRestoreModal: (visa: IVisaManagementItemGetModel) => void;
	openViewDetailsModal: (visa: IVisaManagementItemGetModel) => void;
	deleteVisa: (params: {
		visaId: string;
		restore?: boolean;
		t: ITranslateFunction;
	}) => Promise<void>;
	loading: boolean;
}
