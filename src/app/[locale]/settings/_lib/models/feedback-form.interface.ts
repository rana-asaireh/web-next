import {ITranslations} from '@bloovo/web-core/ui';

export interface ICategoryCriteria {
	_id: string;
	display_name: string;
	weight?: number;
	type: string;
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

export interface IFeedBackFormProps {
	categories: ISurveyCategoryWithCriteria[];
	markingCriteria: IMarkingCriteria[];
	recommendationOptions: IRecommendationOption[];
	title: string;
	isPreviewMode?: boolean;
}
