import {IElasticResponse, IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {ICreatedBy} from '@users/_lib/models/user-data.interface';
import {IBaseLookup} from './lookups.interface';
import {Errors} from '@bloovo/web-core/models';

export interface IBenefitDetails {
	percentage: string | null;
	amount: string | null;
	formula: string | null;
}

export interface ISubBenefit {
	_id: string;
	name: string;
	value?: number;
	percentage: number;
	translations: ITranslations;
}

export interface IBenefit {
	_id: string;
	name: string;
	type: number; // 1=percentage, 2=amount, 3=free_text, 4=combined
	details: IBenefitDetails;
	sub_benefits: ISubBenefit[];
	translations: ITranslations;
}

export interface IBenefitOrganizationStructure {
	_id: string;
	name: string;
}

export interface ISalaryScaleUnitLevel {
	_id?: string;
	name: string;
	order?: number;
}

export interface IBenefitItemSalaryScaleUnit {
	_id?: string;
	name: string;
	level: ISalaryScaleUnitLevel;
	translations?: ITranslations;
}

export interface IBenefitsCategorized {
	percentage: IBenefit[];
	amount: IBenefit[];
	combined: IBenefit[];
	free_text: IBenefit[];
}

export interface IBenefitItem extends IKbListCardItem {
	_id: string;
	name: string;
	deleted: boolean;
	country?: IBaseLookup;
	city?: IBaseLookup;
	organization_structure?: IBenefitOrganizationStructure | null;
	candidate_nationalities: IBaseLookup[];
	salary_scale_units: IBenefitItemSalaryScaleUnit[];
	benefits: IBenefitsCategorized;
	created_by?: ICreatedBy;
}

export interface IBenefitsAndDeductionsList extends IElasticResponse {
	docs: IBenefitItem[];
}

export interface IUseBenefitsAndDeductionsListReturn {
	benefitsListData: IBenefitsAndDeductionsList | undefined;
	isLoadingBenefitsList: boolean;
	benefitsListError: Errors | null;
}

export interface IUseBenefitsAndDeductionsActionsReturn {
	benefitsAndDeductionsActions: ({id}: {id?: string}) => FormActionHandlers;
	handleNavigateToCreate: () => void;
	handleNavigateToEdit: ({item}: {item: IKbListCardItem}) => void;
	handleDeleteOrRestore: ({item, actionType}: {item: IKbListCardItem; actionType: string}) => Promise<void>;
	isActionLoading: boolean;
}

export interface IBenefitsAndDeductionsCardProps {
	benefitItem: IBenefitItem;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: ({actionType, item}: {actionType: string; item: IKbListCardItem}) => Promise<void>;
}

export interface IBenefitsAndDeductionsTabBenefitCardProps {
	benefit: IBenefit;
}

export interface IBenefitsAndDeductionsListTabProps {
	benefits: IBenefit[];
	benefitType: string;
	renderCard: (benefit: IBenefit) => React.ReactNode;
}
