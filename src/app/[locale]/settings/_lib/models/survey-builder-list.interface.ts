import {
	IElasticResponse,
	IKbListCardItem,
	IKbModalSchema,
	InputSchema,
	ITranslations
} from '@bloovo/web-core/ui';
import {FieldArrayWithId, UseFormReturn} from 'react-hook-form';
import {Dispatch, SetStateAction} from 'react';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {ICreatedBy} from '@users/_lib/models/user-data.interface';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';

export interface ISurveyCategory {
	_id: string;
	deleted?: boolean;
	name: string;
	translations?: ITranslations;
	created_at?: string;
	updated_at?: string;
}

export interface ICategoryCriteria {
	_id: string;
	display_name: string;
	weight?: number;
	type: string;
}

export interface ISurveyCategoryWithCriteria {
	_id: string;
	name: string;
	translations?: ITranslations;
	criteria: ICategoryCriteria[];
	weight?: number;
	number_of_free_questions?: number;
}

export interface ISurveyMarkingCriteria {
	name: string;
	value?: number;
}

export interface ISurveyRecommendationOption {
	name: string;
}

export interface ISurvey {
	_id: string;
	name: string;
	categories: ISurveyCategoryWithCriteria[];
	selectedCategories?: string[];
	survey_marking_criteria: ISurveyMarkingCriteria[];
	recommendation_options: ISurveyRecommendationOption[];
	deleted: boolean;
	created_at: string;
	updated_at: string;
	created_by: ICreatedBy;
}

export interface ISurveyList extends IElasticResponse {
	docs: ISurvey[];
}

export interface IUseSurveyBuilderActionsReturn {
	surveyBuilderActions: ({id}: {id?: string}) => FormActionHandlers;
	onClickCreateButton: () => void;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: ({
		item,
		actionType
	}: {
		item: IKbListCardItem;
		actionType: string;
	}) => Promise<void>;
	isLoading: boolean;
}

export interface IAddCategoryFormValues {
	name: string;
	translations: ITranslations;
}

export interface IUseSurveyBuilderListAddCategoryModalFormReturn {
	methods: UseFormReturn<IAddCategoryFormValues>;
	inputSchemas: InputSchema[];
	modalSchema: IKbModalSchema;
	isSubmitting: boolean;
	isLoadingLanguages: boolean;
	onSubmit: (values: IAddCategoryFormValues) => void;
}

export interface ISurveyBuilderListAddCategoryModalProps {
	opened: boolean;
	onClose: () => void;
	onAddCategory: (category: ISurveyCategory) => boolean;
}

export interface ICategoryCriteriaFormValues {
	display_name: string;
	weight: string;
	type: string;
}

export interface IUseSurveyBuilderListSelectedCategoriesReturn {
	selectedCategories: ISurveyCategory[];
	addCategory: (category: ISurveyCategory) => void;
	removeCategory: (categoryId: string) => void;
	updateCategory: (
		categoryId: string,
		updates: Partial<ISurveyCategory>
	) => void;
	reorderCategories: (startIndex: number, endIndex: number) => void;
	clearCategories: () => void;
	isSelected: (categoryId: string) => boolean;
}

export interface IUseSurveyBuilderListFormReturn {
	form: UseFormReturn<ISurvey>;
	formCategories: ISurveyCategory[];
	isLoadingMainCategories: boolean;
	surveyCategoriesFields: FieldArrayWithId<ISurvey, 'categories', 'id'>[];
	addCategory: (category: ISurveyCategory) => boolean;
	removeCategory: (categoryId: string) => void;
	onSubmit: (data: ISurvey) => Promise<void>;
	categorySelectionSchema: InputSchema;
}

export interface IUseSyncCategoriesWithFieldsParams {
	formSelectedCategoryIds: string[];
	formCategories: ISurveyCategory[];
	surveyCategoriesFields: FieldArrayWithId<ISurvey, 'categories', 'id'>[];
	append: (value: ISurveyCategoryWithCriteria) => void;
	remove: (index: number) => void;
}

export interface IUseSurveyBuilderListCriteriaFormParams {
	categoryKey: string;
	criteriaIndex: number;
}

export interface ICriteriaFieldNames {
	type: string;
	weight: string;
	displayName: string;
}

export interface IUseSurveyBuilderListCriteriaFormReturn {
	showNameField: boolean;
	showWeightField: boolean;
	fieldNames: ICriteriaFieldNames;
}

export interface ISurveyBuilderListDeleteModalProps {
	opened: boolean;
	message: string;
	isLoading?: boolean;
	onClose: () => void;
	onConfirm: () => void;
}

export interface IUseSurveyBuilderListCategoryCardReturn {
	criteriaFields: FieldArrayWithId[];
	totalWeightSchema: InputSchema;
	categoryKey: string;
	handleAddCriteria: () => void;
	handleRemoveCriteria: (criteriaIndex: number) => void;
}

// ========== API PAYLOAD INTERFACES ==========

/**
 * Criteria structure for API payload (without _id)
 */
export interface ISurveyCriteriaPayload {
	display_name: string;
	weight: number;
	type: string;
}

/**
 * Category structure for API payload (without _id)
 */
export interface ISurveyCategoryPayload {
	name: string;
	translations?: ITranslations;
	weight: number;
	criteria: ISurveyCriteriaPayload[];
	number_of_free_questions: number;
}

/**
 * Survey marking criteria for API payload
 */
export interface ISurveyMarkingCriteriaPayload {
	name: string;
	value: number;
}

/**
 * Complete survey payload for API (excludes UI-specific and metadata fields)
 */
export interface ISurveyPayload {
	name: string;
	categories: ISurveyCategoryPayload[];
	survey_marking_criteria: ISurveyMarkingCriteriaPayload[];
	recommendation_options: ISurveyRecommendationOption[];
}

// ========== COMPONENT PROPS INTERFACES ==========

/**
 * Shared props for category form components
 */
export interface ISurveyCategoryFormProps {
	formCategories: ISurveyCategory[];
	isLoadingMainCategories: boolean;
	addCategory: (category: ISurveyCategory) => boolean;
	categorySelectionSchema: InputSchema;
}

export type ISurveyBuilderListCategorySelectionProps = Omit<
	ISurveyCategoryFormProps,
	'formCategories'
>;

export type ISurveyBuilderListBasicDetailsSectionProps = Omit<
	ISurveyCategoryFormProps,
	'formCategories'
>;

export interface ISurveyBuilderListCategoryCardProps {
	categoryIndex: number;
	categoryName: string;
	onRemove: () => void;
}

export interface ISurveyBuilderListCategoryCriteriaFormProps {
	categoryKey: string;
	criteriaIndex: number;
	canRemove: boolean;
	onRemove: () => void;
}

export interface ISurveyBuilderListMarkingCriteriaFormProps {
	markingCriteriaIndex: number;
	canRemove: boolean;
	onRemove: () => void;
}

export interface ISurveyBuilderListRecommendationOptionsFormProps {
	recommendationOptionIndex: number;
	canRemove: boolean;
	onRemove: () => void;
}

export interface ISurveyBuilderListSelectedCategoriesProps {
	surveyCategoriesFields?: ISurveyCategoryWithCriteria[];
	onRemoveCategory: (categoryId: string) => void;
}

export interface ISurveyBuilderListHeaderActionsProps {
	handleCreate: () => void;
}

export interface ISurveyBuilderListFormProps {
	surveyData?: ISurvey;
}

// ========== HOOK PARAMS/RETURN INTERFACES ==========

export interface IUseCategoryTranslationFormParams {
	formMethods: UseFormReturn<IAddCategoryFormValues>;
}

export interface IUseCategoryTranslationFormReturn {
	translationInputSchemas: InputSchema[];
	isLoadingLanguages: boolean;
	defaultLanguageAbbreviation: string | null;
}

/**
 * Parameters for the useSurveyCategoryInitialization hook.
 */
export interface IUseSurveyCategoryInitializationParams {
	/** Categories fetched from the API (master data) */
	apiCategories: ISurveyCategory[] | undefined;
	/** Existing survey data (for edit mode) */
	surveyData: ISurvey | undefined;
	/** React Hook Form instance */
	form: UseFormReturn<ISurvey>;
	/** State setter for form categories */
	setFormCategories: Dispatch<SetStateAction<ISurveyCategory[]>>;
}

/**
 * Return type for the useSurveyBuilderListSchemas hook.
 */
export interface IUseSurveyBuilderListSchemasReturn {
	/** Combined input schemas for form validation */
	inputSchemaForValidation: InputSchema[];
	/** Dynamic category selection schema based on available categories */
	categorySelectionSchema: InputSchema;
}

export interface IUseSurveyBuilderListFormValidationParams {
	t: ITranslateFunction;
}
