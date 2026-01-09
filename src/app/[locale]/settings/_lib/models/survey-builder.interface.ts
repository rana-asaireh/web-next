import {IElasticResponse, IKbListCardItem, IKbModalSchema, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {FieldArrayWithId, UseFormReturn} from 'react-hook-form';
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

export interface ISurveyCriteriaPayload {
	display_name: string;
	weight: number;
	type: string;
}

export interface ISurveyCategoryPayload {
	name: string;
	translations?: ITranslations;
	weight: number;
	criteria: ISurveyCriteriaPayload[];
	number_of_free_questions: number;
}

export interface ISurveyMarkingCriteriaPayload {
	name: string;
	value: number;
}

export interface ISurveyPayload {
	name: string;
	categories: ISurveyCategoryPayload[];
	survey_marking_criteria: ISurveyMarkingCriteriaPayload[];
	recommendation_options: ISurveyRecommendationOption[];
}

export interface ISurveyLayout {
	_id: string;
	name: string;
	content: string;
	active: boolean;
	deleted: boolean;
	created_at: string;
	updated_at: string;
}

export interface IUseSurveyBuilderActionsReturn {
	surveyBuilderActions: ({id}: {id?: string}) => FormActionHandlers;
	onClickCreateButton: () => void;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: ({item, actionType}: {item: IKbListCardItem; actionType: string}) => Promise<void>;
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
	isLoadingLanguages: boolean;
	onSubmit: (values: IAddCategoryFormValues) => void;
}

export interface IUseSurveyBuilderListFormReturn {
	form: UseFormReturn<ISurvey>;
	formCategories: ISurveyCategory[];
	isSubmitting: boolean;
	addCategory: (category: ISurveyCategory) => boolean;
	onSubmit: (data: ISurvey) => Promise<void>;
	categorySelectionSchema: InputSchema;
	onCategoryChange: ({inputName}: {inputName: string}) => void;
	categoriesFields: FieldArrayWithId<ISurvey, 'categories', 'id'>[];
	removeCategory: (categoryId: string) => void;
}

export interface ISurveyBuilderListFormParams {
	surveyData?: ISurvey;
	categories: ISurveyCategory[];
}

export interface ISurveyCategoryBase {
	name: string;
	translations?: ITranslations;
}

export interface IUseSurveyBuilderDataReturn {
	surveyData: ISurvey | undefined;
	categories: ISurveyCategory[];
	isLoading: boolean;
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

export interface IUseSurveyBuilderListCategoryCriteriasSectionReturn {
	criteriaFields: FieldArrayWithId[];
	handleAddCriteria: () => void;
	handleRemoveCriteria: (criteriaIndex: number) => void;
}

export interface IUseSurveyBuilderListMarkingCriteriaReturn {
	markingCriteriaFields: FieldArrayWithId<ISurvey, 'survey_marking_criteria', 'id'>[];
	handleRemove: (index: number) => void;
	handleAppend: () => void;
}

export interface IUseSurveyBuilderListRecommendationOptionsReturn {
	recommendationOptionsFields: FieldArrayWithId<ISurvey, 'recommendation_options', 'id'>[];
	handleRemove: (index: number) => void;
	handleAppend: () => void;
}

export interface IUseSurveyBuilderListSchemasReturn {
	inputSchemaForValidation: InputSchema[];
	categorySelectionSchema: InputSchema;
}

export interface IUseSurveyBuilderListPreviewReturn {
	isPreviewModalOpen: boolean;
	openPreviewModal: () => void;
	closePreviewModal: () => void;
	canShowPreview: boolean;
	previewData: {
		categories: ISurveyCategoryWithCriteria[];
		markingCriteria: ISurveyMarkingCriteria[];
		recommendationOptions: ISurveyRecommendationOption[];
		surveyName: string;
	} | null;
	layoutContent?: string;
	handlePrint: () => void;
}

export interface IUseSurveyBuilderListPreviewWithLayoutParams {
	layoutContent: string;
}

export interface IUseSurveyBuilderListPreviewWithLayoutReturn {
	layoutHeader: string;
	layoutFooter: string;
}

export interface ISurveyBuilderListAddCategoryModalProps {
	opened: boolean;
	onClose: () => void;
	onAddCategory: (category: ISurveyCategory) => boolean;
}

export interface ISurveyBuilderListDeleteModalProps {
	opened: boolean;
	message: string;
	isLoading?: boolean;
	onClose: () => void;
	onConfirm: () => void;
}

export interface ISurveyBuilderListCategoryCriteriasSectionProps {
	categoryKey: string;
}

export interface ISurveyBuilderListCategoryTotalWeightInputProps {
	categoryKey: string;
}

export interface ISurveyCategoryFormProps {
	formCategories: ISurveyCategory[];
	addCategory: (category: ISurveyCategory) => boolean;
	categorySelectionSchema: InputSchema;
	onCategoryChange: ({inputName}: {inputName: string}) => void;
}

export type ISurveyBuilderListCategorySelectionProps = Omit<ISurveyCategoryFormProps, 'formCategories'>;

export type ISurveyBuilderListBasicDetailsSectionProps = Omit<ISurveyCategoryFormProps, 'formCategories'>;

export interface ISurveyBuilderListCategoryCardProps {
	categoryIndex: number;
	category: ISurveyCategory;
	onRemove: (categoryId: string) => void;
}

export interface IUseSurveyBuilderListCategoryCardParams {
	category: ISurveyCategory;
	onRemove: (categoryId: string) => void;
}

export interface IUseSurveyBuilderListCategoryCardReturn {
	categoryName: string;
	opened: boolean;
	open: () => void;
	close: () => void;
	handleRemove: () => void;
}

export interface ISurveyBuilderListCategoryCriteriaFormProps {
	categoryKey: string;
	criteriaIndex: number;
	canRemove: boolean;
	onRemove: (index: number) => void;
	removeIndex: number;
}

export interface ISurveyBuilderListCategoryCriteriaTypeProps {
	categoryKey: string;
	criteriaIndex: number;
	canRemove: boolean;
	onRemove: () => void;
}

export interface ISurveyBuilderListCategoryCriteriaNameProps {
	categoryKey: string;
	criteriaIndex: number;
	canRemove: boolean;
	onRemove: () => void;
}

export interface ISurveyBuilderListCategoryCriteriaWeightProps {
	categoryKey: string;
	criteriaIndex: number;
}

export interface ISurveyBuilderListMarkingCriteriaFormProps {
	markingCriteriaIndex: number;
	canRemove: boolean;
	onRemove: (index: number) => void;
	removeIndex: number;
}

export interface ISurveyBuilderListRecommendationOptionsFormProps {
	recommendationOptionIndex: number;
	canRemove: boolean;
	onRemove: (index: number) => void;
	removeIndex: number;
}

export interface ISurveyBuilderListSelectedCategoriesProps {
	categoriesFields: FieldArrayWithId<ISurvey, 'categories', 'id'>[];
	removeCategory: (categoryId: string) => void;
}

export interface ISurveyBuilderListHeaderActionsProps {
	handleCreate: () => void;
}

export interface ISurveyBuilderListFormProps {
	surveyData?: ISurvey;
	categories: ISurveyCategory[];
}

export interface ISurveyBuilderListPreviewModalProps {
	opened: boolean;
	onClose: () => void;
	categories: ISurveyCategoryWithCriteria[];
	markingCriteria: ISurveyMarkingCriteria[];
	recommendationOptions: ISurveyRecommendationOption[];
	surveyName: string;
	layoutContent?: string;
	onPrint: () => void;
}

export interface ISurveyBuilderListPreviewProps {
	categories: ISurveyCategoryWithCriteria[];
	markingCriteria: ISurveyMarkingCriteria[];
	recommendationOptions: ISurveyRecommendationOption[];
	surveyName: string;
}

export interface ISurveyBuilderListPreviewWithLayoutProps extends ISurveyBuilderListPreviewProps {
	layoutContent: string;
}

export interface ISurveyBuilderListPreviewMarkingCriteriaHeaderProps {
	markingCriteria: ISurveyMarkingCriteria[];
}

export interface ISurveyBuilderListPreviewCategoryProps {
	category: ISurveyCategoryWithCriteria;
	markingCriteria: ISurveyMarkingCriteria[];
}

export interface ISurveyBuilderListPreviewCriterionProps {
	criterion: ICategoryCriteria;
	markingCriteria: ISurveyMarkingCriteria[];
}

export interface ISurveyBuilderListPreviewRecommendationOptionsProps {
	recommendationOptions: ISurveyRecommendationOption[];
}

export interface ISurveyBuilderListPreviewButtonProps {
	isSubmitting: boolean;
}
