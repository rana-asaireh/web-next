import {InputSchema} from '@core/ui/components/models/input-base.type';
import {LANGUAGES as LANGUAGESTYPE} from '@core/models/core.type';
import {ITranslateFunction} from '@core/models/translation.interface';

export interface getPreOfferCheckListItemTitleBasedOnCheckListParamsType {
	inputSchema: InputSchema;
	value: string | string[] | undefined;
	locale: LANGUAGESTYPE;
	t: ITranslateFunction;
}
