import {
	ITranslateFunction,
	LANGUAGES_ABBREVIATION
} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export interface getPreOfferCheckListItemTitleBasedOnCheckListParamsType {
	inputSchema: InputSchema;
	value: string | string[] | undefined;
	locale: LANGUAGES_ABBREVIATION;
	t: ITranslateFunction;
}
