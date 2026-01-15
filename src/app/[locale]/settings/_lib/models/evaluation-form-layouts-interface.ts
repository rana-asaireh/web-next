import {IElasticResponse, IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';

export interface IEvaluationFormLayoutPreviewModalProps {
	opened: boolean;
	onClose: () => void;
	content: string;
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
}

export interface IEvaluationFormLayoutFormReturn {
	variables?: string[];
	isUpdateMode: boolean;
	onSubmit: (values: IEvaluationFormLayoutForm) => void;
	inputSchema: InputSchema[];
	isSubmitLoading: boolean;
	selectedLayout?: IEvaluationFormLayout;
	title: string;
	submitLabel: string;
}
