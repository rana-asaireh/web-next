import {IElasticResponse, IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {UseFormReturn} from 'react-hook-form';

export interface IEvaluationFormPreviewModalProps {
	opened: boolean;
	onClose: () => void;
	content: string;
	evaluationFormData?: IEvaluationForm;
}

export interface IEvaluationForm extends IKbListCardItem {
	_id: string;
	name: string;
	categories: IEvaluationFormCategoryWithCriteria[];
	selectedCategories?: string[];
	evaluation_marking_criteria: IEvaluationFormMarkingCriteria[];
	recommendation_options: IEvaluationFormRecommendationOption[];
}

export interface IEvaluationFormCategoryWithCriteria {
	_id: string;
	name: string;
	translations?: ITranslations;
	criteria: ICategoryCriteria[];
	weight?: number;
	number_of_free_questions?: number;
}

export interface ICategoryCriteria {
	_id: string;
	display_name: string;
	weight?: number;
	type: string;
	optional?: boolean;
}

export interface IEvaluationFormMarkingCriteria {
	name: string;
	value?: number;
}

export interface IEvaluationFormRecommendationOption {
	name: string;
}

export interface IUseEvaluationFormLayoutPreview {
	evaluationFormLayoutVariables: {
		logo: React.ReactNode;
		content: React.ReactNode;
	};
	contentRef: React.RefObject<HTMLDivElement | null>;
	handlePrint: () => void;
}

export interface IEvaluationFormLayout extends IKbListCardItem {
	content: string;
	deleted: boolean;
	created_at: string;
	updatedAt: string;
	active: boolean;
	variables: string[];
}

export interface IEvaluationFormLayoutsList extends IElasticResponse {
	docs: IEvaluationFormLayout[];
}

export interface IEvaluationFormLayouts {
	isLoading: boolean;
	handleDeleteConfirm: ({item}: {item: IEvaluationFormLayout}) => Promise<void>;
	handleEdit: ({layoutId}: {layoutId: string}) => void;
	layoutsData?: IEvaluationFormLayoutsList;
	layoutsRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	handleCreateLayout: () => void;
	layoutsError?: Errors | null;
}

export interface IEvaluationFormLayoutForm {
	name: string;
	content: string;
	active: boolean;
}

export interface ICreateEvaluationFormLayoutProps {
	id?: string;
	title?: string;
	submitLabel?: string;
	methods?: UseFormReturn<IEvaluationFormLayoutForm>;
}

export interface IEvaluationFormLayoutFormReturn {
	isUpdateMode: boolean;
	onSubmit: (values: IEvaluationFormLayoutForm) => void;
	isSubmitLoading: boolean;
	selectedLayout?: IEvaluationFormLayout;
}
