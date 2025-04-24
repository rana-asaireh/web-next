import {IElasticResponse} from '@/core/ui/components/models/elastic-search.interface';
import {IEmployeeRole} from './roles-permissions.interface';
import {DELETE_MODAL_TYPES} from '@/core/constants/general';

export interface IEmployees extends IElasticResponse {
	docs: IEmployee[];
}

export interface IEmployee {
	_id: string;
	firstName: string;
	lastName: string;
	email: string;
	mobileNumber: string;
	roles: IEmployeeRole[] | string[];
	permissions: string[];
	grantedAllAccessControl: boolean;
	deleted: boolean;
	confirmed: boolean;
}

export interface IUseEmployeeActions {
	handleEdit: () => void;
	handleDelete: () => void;
	handleRestore: () => void;
	handleModalClose: () => void;
	handleModalSubmit: () => void;
	handleResendActivationOpen: () => void;
	handleResendActivationClose: () => void;
	handleResendEmployeeActivation: () => Promise<void>;
	isModalOpen: boolean;
	isResendActivationModalOpen: boolean;
	modalAction: DELETE_MODAL_TYPES.DELETE | DELETE_MODAL_TYPES.RESTORE | null;
	loading: boolean;
}
