import {ICreatedBy, IUpdatedBy} from '@jobs/_lib/models/stages.interface';
import {IElasticResponse} from '@bloovo/web-core/ui';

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

export interface IUseSurveyBuilderLayoutsActionsReturn {
	onClickCreateButton: () => void;
	onClickDeleteButton: ({item}: {item: ISurveyBuilderLayout}) => void;
	onClickEditButton: ({item}: {item: ISurveyBuilderLayout}) => void;
}
