import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {UseFormReturn} from 'react-hook-form';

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
