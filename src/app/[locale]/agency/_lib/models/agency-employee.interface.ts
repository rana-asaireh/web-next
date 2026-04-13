import {FieldValues, UseFormReturn} from 'react-hook-form';
import {IElasticResponse, IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {ActionType} from '@core-adapter/_lib/model/form.type';

/**
 * Main Agency Employee interface - includes _id
 */
export interface IAgencyEmployee extends IKbListCardItem, IAgencyEmployeeBaseData {
	middle_name?: string;
	country?: IBaseLookup;
	city?: IBaseLookup;
	type: string;
	deleted: boolean;
	created_at: string;
	updated_at: string;
	full_name?: string;
	last_login_date?: string;
	last_sign_in_ip?: string;
}

/**
 * Paginated response for employee list
 */
export interface IAgencyEmployeeList extends IElasticResponse {
	docs: IAgencyEmployee[];
}

/**
 * Props for AgencyEmployeeList component
 */
export interface IAgencyEmployeeListProps {
	agencyId: string;
}

/**
 * Props for AgencyEmployeeItem component
 */
export interface IAgencyEmployeeItemProps {
	employee: IAgencyEmployee;
	onClickDeleteButton: ({employee, actionType}: {employee: IAgencyEmployee; actionType: ActionType}) => Promise<void>;
	requiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickEditButton: ({employee}: {employee: IAgencyEmployee}) => void;
	isDeleteSubmitting: boolean;
}

/**
 * Return type for useAgencyEmployeeList hook
 */
export interface IUseAgencyEmployeeListReturn {
	employeeList: IAgencyEmployeeList | undefined;
	isLoading: boolean;
	agencyEmployeeRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickEditButton: ({employee}: {employee: IAgencyEmployee}) => void;
	selectedEmployee?: IAgencyEmployee | null;
	employeeFormOpened: boolean;
	openEmployeeForm: () => void;
	closeEmployeeForm: () => void;
	onCloseEmployeeForm: () => void;
	onClickDeleteButton: ({employee, actionType}: {employee: IAgencyEmployee; actionType: ActionType}) => Promise<void>;
	isDeleteSubmitting: boolean;
}

/**
 * Return type for useAgencyEmployeeListActions hook
 */
export interface IUseAgencyEmployeeListActionsReturn {
	isSubmitting: boolean;
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => Promise<void>;
}

/**
 * Employee form data for create/update
 */
export interface IAgencyEmployeeBaseData {
	first_name: string;
	last_name: string;
	email: string;
	phone_number: string;
	parent?: string;
}

/**
 * Props for EmployeeFormModal component
 */
export interface IEmployeeFormModalProps extends IEmployeeFormModalBase {
	opened: boolean;
}

/**
 * Props for useEmployeeFormModal hook
 */
export interface IEmployeeFormModalBase {
	employee?: IAgencyEmployee | null;
	agencyId: string;
	onClose: () => void;
}

/**
 * Return type for useEmployeeFormModal hook
 */
export interface IUseEmployeeFormModalReturn {
	form: UseFormReturn<IAgencyEmployeeBaseData>;
	inputSchema: InputSchema[];
	isSubmitting: boolean;
	isEditMode: boolean;
	handleSubmit: (formData: IAgencyEmployeeBaseData) => void;
	handleClose: () => void;
}
export interface IAgencyEmployeeListHeaderProps {
	openEmployeeForm: () => void;
	employeeFormOpened: boolean;
	onCloseEmployeeForm: () => void;
	selectedEmployee?: IAgencyEmployee | null;
	agencyId: string;
}
