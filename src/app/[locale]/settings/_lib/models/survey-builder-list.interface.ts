import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';

export interface ISurvey {
	_id: string;
	name: string;
	deleted?: boolean;
	created_at?: string;
	created_by?: {
		at?: string;
	};
}

export interface ISurveyList extends IElasticResponse {
	docs: ISurvey[];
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
