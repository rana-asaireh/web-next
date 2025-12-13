import {ICreatedBy, IUpdatedBy} from '@jobs/_lib/models/stages.interface';
import {IElasticResponse, IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';

export interface ISurveyBuilderLayout {
	active: boolean;
	content: string;
	created_at: string;
	created_by: ICreatedBy;
	deleted: boolean;
	name: string;
	updated_at: string;
	updated_by: IUpdatedBy;
	_id: string;
	variables: string[];
}

export interface ISurveyBuilderLayoutList extends IElasticResponse {
	docs: ISurveyBuilderLayout[];
}

export interface ISurveyBuilderLayoutForm {
	name: string;
	content: string;
	active: boolean;
}

export interface IUseSurveyBuilderLayoutFormReturn {
	variables: string[];
	isUpdateMode: boolean;
	onSubmit: (values: ISurveyBuilderLayoutForm) => Promise<void>;
	inputSchema: InputSchema[];
	isSubmitLoading: boolean;
	selectedLayout?: ISurveyBuilderLayout;
	title: string;
	submitLabel: string;
}

export interface IUseSurveyBuilderLayoutsActionsReturn {
	onClickCreateButton: () => void;
	onClickDeleteButton: ({item, actionType}: {item: IKbListCardItem; actionType: string}) => Promise<void>;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onSubmitLayoutForm: ({
		formValue,
		id,
		isUpdateMode
	}: {
		formValue: ISurveyBuilderLayoutForm;
		id?: string;
		isUpdateMode: boolean;
	}) => Promise<void>;
	layoutVariables: string[];
	isLoading: boolean;
}
export interface ISurveyBuilderLayoutSubmitFormProps {
	id?: string;
}

export interface ISurveyBuilderLayoutFormValues {
	name: string;
	content: string;
	active: boolean;
}

export interface IUseSurveyBuilderLayoutFormOptions {
	id?: string;
}
export interface ISurveyBuilderLayoutPreviewModalProps {
	opened: boolean;
	onClose: () => void;
	content: string;
	themeContent?: string;
}

export interface IUseSurveyBuilderLayoutPreviewModalOptions {
	content: string;
	themeContent?: string;
	ratingScaleTitle?: string;
	commentsTitle?: string;
}

export interface IUseSurveyBuilderLayoutPreviewModalReturn {
	processedContent: string;
	previewContentRef: React.RefObject<HTMLDivElement>;
	handlePrint: () => void;
	effectiveThemeContent?: string;
}

export interface ISurveyTheme {
	_id: string;
	name: string;
	content: string;
	active: boolean;
	created_at: string;
	updated_at: string;
}

export interface ISurveyBuilderLogoProps {
	'data-logo-url'?: string;
}
