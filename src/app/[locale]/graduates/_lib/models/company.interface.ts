import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn, FieldValues} from 'react-hook-form';
import {IUseKbFetchResponse} from '@bloovo/web-core/models';

export interface ICompanyContact {
	name: string;
	title: string;
	phoneNumber: string;
	email: string;
}

export interface ICompany extends IKbListCardItem {
	_id: string;
	name: string;
	cr_number: string;
	country: string;
	city: string;
	sector: string;
	location: string;
	functionalArea: string;
	contactPerson: ICompanyContact;
	logo?: {
		logo: string;
	};
}

export interface ICompanyListResponse {
	docs: ICompany[];
	totalDocs: number;
	limit: number;
	page: number;
	pages: number;
}

export type IUseGetCompaniesReturn = IUseKbFetchResponse<ICompanyListResponse>;

export interface ICompanyFormData {
	name: string;
	cr_number: string;
	country: string;
	city: string;
	sector: string;
	contactPerson: ICompanyContact;
}

export interface IUseCompanyListActionsReturn {
	onSubmit: (params: {formValue: FieldValues; actionType: ActionType}) => Promise<void>;
	isSubmitting: boolean;
}

export interface IUseCompanyListReturn {
	data: ICompanyListResponse | undefined;
	isLoading: boolean;
	opened: boolean;
	selectedCompany: ICompany | undefined;
	queryString: string;
	handleAdd: () => void;
	handleEdit: (company: ICompany) => void;
	handleDelete: (company: ICompany) => void;
	setIsModalOpened: (opened: boolean) => void;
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
	submitLabel: string;
	closeLabel: string;
	handleSubmit: () => void;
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
	onDelete: (company: ICompany) => void;
}
