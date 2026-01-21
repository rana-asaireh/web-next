import {IElasticResponse, IKbListCardItem, IKbModalSchema, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {FieldArrayWithId, UseFormReturn} from 'react-hook-form';
import {ICreatedBy} from '@users/_lib/models/user-data.interface';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {RefObject} from 'react';

export interface IEvaluationFormCategory {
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
	optional?: boolean;
}

export interface IEvaluationFormCategoryWithCriteria {
	_id: string;
	name: string;
	translations?: ITranslations;
	criteria: ICategoryCriteria[];
	weight?: number;
	number_of_free_questions?: number;
}

export interface IEvaluationFormMarkingCriteria {
	name: string;
	value?: number;
}

export interface IEvaluationFormRecommendationOption {
	name: string;
}

export interface IEvaluationForm extends IKbListCardItem {
	_id: string;
	name: string;
	categories: IEvaluationFormCategoryWithCriteria[];
	selectedCategories?: string[];
	evaluation_marking_criteria: IEvaluationFormMarkingCriteria[];
	recommendation_options: IEvaluationFormRecommendationOption[];
	deleted: boolean;
	created_at: string;
	updated_at: string;
	created_by: ICreatedBy;
}

export interface IEvaluationFormList extends IElasticResponse {
	docs: IEvaluationForm[];
}

export interface IEvaluationFormCriteriaPayload {
	display_name: string;
	weight: number;
	type: string;
	optional?: boolean;
}

export interface IEvaluationFormCategoryPayload {
	name: string;
	translations?: ITranslations;
	weight: number;
	criteria: IEvaluationFormCriteriaPayload[];
	number_of_free_questions: number;
}

export interface IEvaluationFormMarkingCriteriaPayload {
	name: string;
	value: number;
}

export interface IEvaluationFormPayload {
	name: string;
	categories: IEvaluationFormCategoryPayload[];
	evaluation_marking_criteria: IEvaluationFormMarkingCriteriaPayload[];
	recommendation_options: IEvaluationFormRecommendationOption[];
}

export interface IEvaluationFormLayout {
	_id: string;
	name: string;
	content: string;
	active: boolean;
	deleted: boolean;
	created_at: string;
	updated_at: string;
}

export interface IUseEvaluationFormActionsReturn {
	evaluationFormActions: ({id}: {id?: string}) => FormActionHandlers;
	onClickCreateButton: () => void;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: ({item, actionType}: {item: IKbListCardItem; actionType: string}) => Promise<void>;
	isLoading: boolean;
}

export interface IAddCategoryFormValues {
	name: string;
	translations: ITranslations;
}

export interface IUseEvaluationFormListAddCategoryModalFormReturn {
	methods: UseFormReturn<IAddCategoryFormValues>;
	inputSchemas: InputSchema[];
	modalSchema: IKbModalSchema;
	isLoadingLanguages: boolean;
	onSubmit: (values: IAddCategoryFormValues) => void;
}

export interface IUseEvaluationFormListFormReturn {
	form: UseFormReturn<IEvaluationForm>;
	formCategories: IEvaluationFormCategory[];
	isSubmitting: boolean;
	categoriesFields: FieldArrayWithId<IEvaluationForm, 'categories', 'id'>[];
	categorySelectionSchema: InputSchema;
	addCategory: (category: IEvaluationFormCategory) => boolean;
	onSubmit: (data: IEvaluationForm) => Promise<void>;
	onCategoryChange: () => void;
	removeCategory: (categoryId: string) => void;
	moveCategoryUp: (index: number) => void;
	moveCategoryDown: (index: number) => void;
}

export interface IEvaluationFormListFormParams {
	evaluationFormData?: IEvaluationForm;
	categories: IEvaluationFormCategory[];
}

export interface IUseEvaluationFormDataReturn {
	evaluationFormData: IEvaluationForm | undefined;
	categories: IEvaluationFormCategory[];
	isLoading: boolean;
}

export interface IUseEvaluationFormListCriteriaFormParams {
	categoryKey: string;
	criteriaIndex: number;
}

export interface ICriteriaFieldNames {
	type: string;
	weight: string;
	displayName: string;
	optional: string;
}

export interface IUseEvaluationFormListCriteriaFormReturn {
	showCriteriaNameField: boolean;
	showWeightField: boolean;
	fieldNames: ICriteriaFieldNames;
}

export interface IUseEvaluationFormListSchemasReturn {
	inputSchemaForValidation: InputSchema[];
	categorySelectionSchema: InputSchema;
}

export interface IUseEvaluationFormListPreviewReturn {
	isPreviewModalOpen: boolean;
	openPreviewModal: () => void;
	closePreviewModal: () => void;
	canShowPreview: boolean;
	previewData: {
		categories: IEvaluationFormCategoryWithCriteria[];
		markingCriteria: IEvaluationFormMarkingCriteria[];
		recommendationOptions: IEvaluationFormRecommendationOption[];
		evaluationFormName: string;
	};
	layoutContent?: string;
	handlePrint: () => void;
	contentRef: RefObject<HTMLDivElement | null>;
}

export interface IEvaluationFormListAddCategoryModalProps {
	opened: boolean;
	onClose: () => void;
	onAddCategory: (category: IEvaluationFormCategory) => boolean;
}

export interface IEvaluationFormListDeleteModalProps {
	opened: boolean;
	message: string;
	onClose: () => void;
	onConfirm: () => void;
}

export interface IEvaluationFormCategoryFormProps {
	formCategories: IEvaluationFormCategory[];
	categorySelectionSchema: InputSchema;
	addCategory: (category: IEvaluationFormCategory) => boolean;
	onCategoryChange: () => void;
}

export type IEvaluationFormCategorySectionProps = Omit<IEvaluationFormCategoryFormProps, 'formCategories'>;

export interface IEvaluationFormListCategoryCardProps {
	categoryIndex: number;
	category: IEvaluationFormCategory;
	isFirstItem: boolean;
	isLastItem: boolean;
	onRemove: (categoryName: string) => void;
	onMoveUp: (index: number) => void;
	onMoveDown: (index: number) => void;
}

export interface IEvaluationFormListCategoryCriteriaFormProps {
	categoryKey: string;
	criteriaIndex: number;
	canRemove: boolean;
	onRemove: (index: number) => void;
	removeIndex: number;
}

export interface IEvaluationFormListMarkingCriteriaFormProps {
	markingCriteriaIndex: number;
	canRemove: boolean;
	onRemove: (index: number) => void;
	removeIndex: number;
}

export interface IEvaluationFormListRecommendationOptionsFormProps {
	recommendationOptionIndex: number;
	canRemove: boolean;
	onRemove: (index: number) => void;
	removeIndex: number;
}

export interface IEvaluationFormListSelectedCategoriesProps {
	categoriesFields: FieldArrayWithId<IEvaluationForm, 'categories', 'id'>[];
	removeCategory: (categoryId: string) => void;
	moveCategoryUp: (index: number) => void;
	moveCategoryDown: (index: number) => void;
}

export interface IEvaluationFormListFormProps {
	evaluationFormData?: IEvaluationForm;
	categories: IEvaluationFormCategory[];
}

export interface IEvaluationFormListPreviewModalProps {
	opened: boolean;
	onClose: () => void;
	categories: IEvaluationFormCategoryWithCriteria[];
	markingCriteria: IEvaluationFormMarkingCriteria[];
	recommendationOptions: IEvaluationFormRecommendationOption[];
	evaluationFormName: string;
	layoutContent?: string;
	onPrint: () => void;
	contentRef: RefObject<HTMLDivElement | null>;
}

export interface IEvaluationFormListPreviewProps {
	categories: IEvaluationFormCategoryWithCriteria[];
	markingCriteria: IEvaluationFormMarkingCriteria[];
	recommendationOptions: IEvaluationFormRecommendationOption[];
	evaluationFormName: string;
}

export interface IEvaluationFormListPreviewWithLayoutProps extends IEvaluationFormListPreviewProps {
	layoutContent: string;
	contentRef: RefObject<HTMLDivElement | null>;
}
