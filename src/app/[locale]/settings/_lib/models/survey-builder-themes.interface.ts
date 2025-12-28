import {ICreatedBy, IUpdatedBy} from '@jobs/_lib/models/stages.interface';
import {IElasticResponse} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';
import {ITranslateFunction} from '@bloovo/web-core/models';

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
	is_radio: boolean;
}

export interface ISurveyBuilderThemeList extends IElasticResponse {
	docs: ISurveyBuilderTheme[];
}

export interface ISurveyBuilderThemePreviewModalProps {
	opened: boolean;
	onClose: () => void;
	themeContent: string;
	isRadio: boolean;
}

export interface ISurveyBuilderThemePreviewCategoryProps {
	category: ISurveyBuilderThemePreviewCategory;
	isRadio: boolean;
	isPreviewMode?: boolean;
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
	isPreviewMode?: boolean;
}

export interface ISurveyBuilderThemePreviewOptionsProps {
	options: string[];
	isPreviewMode?: boolean;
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
}

export interface ISurveyBuilderActiveLayout {
	_id: string;
	name: string;
	content: string;
	active: boolean;
	variables: string[];
	deleted: boolean;
	created_at: string;
	updated_at: string;
	created_by: ICreatedBy;
	updated_by: IUpdatedBy;
}

export interface ISurveyBuilderThemeFormProps {
	methods: UseFormReturn;
	themeContent: string;
	markingCriteria: ISurveyBuilderThemePreviewMarkingCriterion[];
	categories: ISurveyBuilderThemePreviewCategory[];
	isRadio: boolean;
	t: ITranslateFunction;
	isPreviewMode?: boolean;
}
