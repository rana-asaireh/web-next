import {IKbListCardItem} from '@bloovo/web-core/ui';

export interface ISurvey {
	_id: string;
	name: string;
	deleted?: boolean;
	created_at?: string;
	created_by?: {
		at?: string;
	};
}

export interface ISurveyList {
	docs: ISurvey[];
	totalDocs: number;
	limit: number;
	page: number;
	totalPages: number;
}

export interface IUseSurveyBuilderActionsReturn {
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
