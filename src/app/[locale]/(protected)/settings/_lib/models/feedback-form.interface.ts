import {IKbOption, ITranslations} from '@bloovo/web-core/ui';

export interface ICategoryCriteria {
	_id: string;
	display_name: string;
	weight?: number;
	type: string;
	optional?: boolean;
}

export interface ISurveyCategoryWithCriteria {
	_id: string;
	name: string;
	translations?: ITranslations;
	criteria: ICategoryCriteria[];
	weight?: number;
	number_of_free_questions?: number;
}

export interface IMarkingCriteria {
	name: string;
	value?: number;
}

export interface IRecommendationOption {
	name: string;
}

export interface IFeedbackFormCategoriesProps {
	categories: ISurveyCategoryWithCriteria[];
	markingCriteria: IMarkingCriteria[];
	isPreviewMode?: boolean;
	isScoreShown?: boolean;
}

export interface IFeedBackFormProps extends IFeedbackFormCategoriesProps {
	recommendationOptions?: IRecommendationOption[];
	title?: string;
	isInterviwerInformationShown?: boolean;
}

export interface IFeedBackCriteriaProps {
	categoryIndex: number;
	criteriaIndex: number;
	displayName: string;
	options: IKbOption[];
	isPreviewMode?: boolean;
	isScoreShown?: boolean;
	weight?: number;
	required: boolean;
}

export interface IFeedbackFormRecommendationOptionsProps {
	recommendationOptions: IRecommendationOption[];
	isPreviewMode?: boolean;
}

export interface IInterviewerInformationProps {
	isPreviewMode?: boolean;
}
