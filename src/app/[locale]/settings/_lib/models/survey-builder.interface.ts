import {ICreatedBy, IUpdatedBy} from '@jobs/_lib/models/stages.interface';
import {IElasticResponse} from '@bloovo/web-core/ui';

export interface ISurveyBuilderTheme {
	active: boolean;
	content: string;
	created_at: string;
	created_by: ICreatedBy;
	deleted: boolean;
	name: string;
	updated_at: string;
	updated_by: IUpdatedBy;
	_id: string;
}

export interface ISurveyBuilderThemeList extends IElasticResponse {
	docs: ISurveyBuilderTheme[];
}
