import {IElasticResponse, IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {BenefitsAndDeductionsActionType} from './benefits-and-deductions.types';
import {ICreatedBy} from '@users/_lib/models/user-data.interface';
import {IBaseLookup} from './lookups.interface';
import {Errors} from '@bloovo/web-core/models';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export interface IBenefitDetails {
	percentage: string | null;
	amount: string | null;
	formula: string | null;
}

export interface ISubBenefit extends IKbListCardItem {
	value?: number;
	percentage: number;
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
	_id: string;
	name: string;
	order?: number;
}

export interface IBenefitItemSalaryScaleUnit extends IKbListCardItem {
	level: ISalaryScaleUnitLevel;
}

export interface IBenefitsCategorized {
	percentage: IBenefit[];
	amount: IBenefit[];
	combined: IBenefit[];
	free_text: IBenefit[];
}

export interface IBenefitItem extends IKbListCardItem {
	deleted: boolean;
	country?: IBaseLookup | string;
	city?: IBaseLookup | string;
	organization_structure?: IBenefitOrganizationStructure | null;
	candidate_nationalities: IBaseLookup[] | string[];
	salary_scale_units: IBenefitItemSalaryScaleUnit[] | Record<string, string>;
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
	handleDeleteOrRestore: ({item, actionType}: {item: IKbListCardItem; actionType: string}) => Promise<void>;
	handleNavigateToEdit: ({item}: {item: IKbListCardItem}) => void;
	setErrors: (error: Error, propertyName?: string | undefined) => void;
	onSubmit: ({
		payload,
		actionType,
		onSuccess
	}: {
		payload: FieldValues | IKbListCardItem;
		actionType: BenefitsAndDeductionsActionType;
		onSuccess?: () => Promise<void>;
	}) => Promise<void>;
	successMessageMap: Record<BenefitsAndDeductionsActionType, (name: string) => string>;
}

export interface IBenefitsAndDeductionsCardProps {
	benefitItem: IBenefitItem;
}

export interface IBenefitsAndDeductionsTabBenefitCardProps {
	benefit: IBenefit;
}

export interface IBenefitFormSubBenefit {
	translations: ITranslations;
	percentage: number | '';
}

export interface IBenefitFormItemDetails {
	percentage?: number | string | null;
	amount?: number | string | null;
	formula?: string | null;
}

export interface IBenefitFormItem {
	translations: ITranslations;
	details?: IBenefitFormItemDetails;
	sub_benefits?: IBenefitFormSubBenefit[];
}

export interface IBenefitsFormCategorized {
	free_text: IBenefitFormItem[];
	amount: IBenefitFormItem[];
	percentage: IBenefitFormItem[];
	combined: IBenefitFormItem[];
}

export interface IBenefitsAndDeductionsFormValues {
	name: string;
	country?: string;
	city?: string;
	candidate_nationalities?: string[];
	salary_scale_units: Record<string, string>;
	benefits: IBenefitsFormCategorized;
}

export interface ISalaryScaleUnit {
	_id: string;
	name: string;
	translations?: ITranslations;
}

export interface ISalaryScaleLevel {
	_id: string;
	name: string;
	order: number;
	units: ISalaryScaleUnit[];
}

export interface IUseBenefitsAndDeductionsFormReturn {
	form: UseFormReturn<IBenefitsAndDeductionsFormValues>;
	onSubmit: (data: IBenefitsAndDeductionsFormValues) => Promise<void>;
	submitButtonPermission: IKbProtectedItem;
	submitLabel: string;
}

export interface IUseBenefitsFieldArrayReturn {
	fields: Record<'id', string>[];
	hasBenefits: boolean;
	handleAddBenefit: () => void;
	handleRemoveBenefit: (index: number) => void;
}

export interface IBenefitsAndDeductionsFormBenefitsNameInputsProps {
	fieldArrayIndex: number;
	namePrefix: string;
	children?: React.ReactNode;
	onRemove: (fieldArrayIndex: number) => void;
}

export interface IBenefitsAndDeductionsFormPercentageSubBenefitsItemProps {
	namePrefix: string;
	fieldArrayIndex: number;
	onRemove: (index: number) => void;
}

export type BenefitCategory = 'free_text' | 'amount' | 'percentage' | 'combined';
export interface IBenefitVariable {
	name: string;
	variable: string;
}

export interface IBenefitsCopyFormValues {
	name: string;
}
