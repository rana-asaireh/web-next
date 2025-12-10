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

export interface ISurveyBuilderThemePreviewModalProps {
	opened: boolean;
	onClose: () => void;
	themeContent: string;
}

export interface ISurveyBuilderThemePreviewCategoryProps {
	category: ISurveyBuilderThemePreviewCategory;
	isRadio: boolean;
}

export interface ISurveyBuilderThemePreviewQuestionProps {
	criterion: {
		_id?: string;
		display_name?: string;
		type: string;
		weight?: number;
	};
	markingCriteria: ISurveyBuilderThemePreviewMarkingCriterion[];
	isRadio: boolean;
	index: number;
	buttonOptions?: string[];
}

export interface ISurveyBuilderThemePreviewButtonGroupProps {
	options: string[];
}

export interface ISurveyBuilderThemePreviewRadioGroupProps {
	options: string[];
}
export interface ISurveyBuilderThemePreviewCategory {
	_id: string;
	name: string;
	number_of_free_questions: number;
	weight: number;
	criteria: Array<{
		_id?: string;
		display_name?: string;
		type: string;
		weight?: number;
	}>;
}

export interface ISurveyBuilderThemePreviewMarkingCriterion {
	name: string;
	value: number;
}

export interface ISurveyBuilderActiveLayout {
	_id: string;
	content: string;
	[key: string]: unknown;
}
