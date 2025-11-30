import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';

export interface IOffersLetterItem extends IKbListCardItem {
	created_at: string;
	content: string;
	name: string;
	deleted?: boolean;
	salary_scale_units: {
		_id: string;
		name: string;
		level: {
			name: string;
			_id: string;
			units: string[];
		};
		levelLookupInfo: {
			label: string;
		}[];
	}[];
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
	onClickPreviewButton: ({doc}: {doc: IOffersLetterItem}) => void;
	offerLetterRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickCreateButton: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
	selectedPreviewDoc: IOffersLetterItem | null;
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
	openPreviewModalContent: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
	salaryScaleData?: ISalaryScaleItem[];
	transformOfferItemData: (source: IOffersLetterItem) => IOfferLetterFormValues;
	error: Errors | null;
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
export interface ISalaryScaleUnit {
	name: string;
	parent: string;
	translations: ITranslations;
	_id: string;
}
