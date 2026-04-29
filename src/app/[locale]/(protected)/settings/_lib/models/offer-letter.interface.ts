import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {
	ISalaryScaleLevel,
	ISalaryScaleUnit,
	ISalaryScaleUnitBase
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export interface IOffersLetterItem extends IKbListCardItem {
	created_at: string;
	content: string;
	name: string;
	deleted?: boolean;
	salary_scale_units: ISalaryScaleUnitOfferItem[];
}
export interface ISalaryScaleUnitOfferItem extends ISalaryScaleUnitBase {
	level?: ISalaryScaleLevel;
}
export interface IOffersLetterDoc extends IElasticResponse {
	docs: IOffersLetterItem[];
}
export interface IOffersLetterDocs {
	isLoading: boolean;
	offersData?: IOffersLetterDoc;
	onClickDeleteButton: ({
		docId,
		docName,
		deleted
	}: {
		docId: string;
		docName: string;
		deleted: boolean;
	}) => Promise<void>;
	onClickEditButton: ({docId}: {docId: string}) => void;
	offerLetterRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickCreateButton: () => void;
	offerDataError?: Errors | null;
}
export interface IOffersLetterFormReturn {
	variables?: string[];
	isUpdateMode: boolean;
	onSubmit: (values: IOfferLetterFormValues) => void;
	isSubmitLoading: boolean;
	submitLabel: string;
	selectedDoc?: IOffersLetterItem;
	goBack: () => void;
	salaryScaleData?: ISalaryScaleItem[];
	error: Errors | null;
	title: string;
	createUpdatePermissions: IKbProtectedItem;
}
export interface IOfferLetterFormValues {
	name: string;
	content: string;
	[key: string]: string;
}
export interface ISalaryScaleItem {
	name: string;
	order: number;
	units: ISalaryScaleUnit[];
	_id: string;
}
export interface IOfferLetterPayload {
	name: string;
	content: string;
	salary_scale_units?: string[];
}
export interface IOfferLetter {
	_id: string;
	content: string;
	createdAt: string;
	name: string;
	deleted: boolean;
	fixed?: boolean;
}
