import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IElasticResponse, IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn, FieldValues} from 'react-hook-form';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';

export interface ICompanyContact {
	contact_person_name: string;
	contact_person_title: string;
	contact_person_phone: string;
	email: string;
}

export interface ICompany extends IKbListCardItem, ICompanyContact {
	_id: string;
	company_name: string;
	cr_number: string;
	country: IBaseLookup;
	city: IBaseLookup;
	sector: IBaseLookup;
	deleted: boolean;
}

export interface ICompanyListResponse extends IElasticResponse {
	docs: ICompany[];
}

export interface ICompanyFormData extends ICompanyContact {
	company_name: string;
	cr_number: string;
	country: string;
	city: string;
	sector: string;
}

export interface IUseCompanyListActionsReturn {
	onSubmit: (params: {formValue: FieldValues; actionType: ActionType}) => Promise<void>;
}

export interface IUseCompanyListReturn {
	data: ICompanyListResponse | undefined;
	isLoading: boolean;
	opened: boolean;
	selectedCompany: ICompany | undefined;
	queryString: string;
	handleAdd: () => void;
	handleEdit: (company: ICompany) => void;
	handleClickDeleteOrRestore: (params: {actionType: string; company: ICompany}) => Promise<void>;
	setIsModalOpened: () => void;
}

export interface IUseCompanyFormModalProps {
	company?: ICompany;
	queryString?: string;
	onClose: () => void;
}

export interface IUseCompanyFormModalReturn {
	form: UseFormReturn<ICompanyFormData>;
	inputSchema: InputSchema[];
	isSubmitting: boolean;
	modalTitle: string;
	onSubmit: (formData: ICompanyFormData) => Promise<void>;
	handleClose: () => void;
}

export interface ICompanyFormModalProps {
	opened: boolean;
	company?: ICompany;
	queryString?: string;
	onClose: () => void;
}

export interface ICompanyListHeaderProps {
	onClickAdd: () => void;
}

export interface ICompanyItemProps {
	company: ICompany;
	onEdit: (company: ICompany) => void;
	onClickDeleteOrRestore: (params: {actionType: string; company: ICompany}) => Promise<void>;
}
