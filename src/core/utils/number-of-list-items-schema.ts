import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {ITranslateFunction} from '@core/models/translation.interface';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {NUMBER_OF_LIST_ITEMS_OPTIONS} from '@core/constants/general';

export const getNumberOfListItemsSchema = ({
	t,
	label
}: {
	t: ITranslateFunction;
	label: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SELECT,
		name: 'numberOfListItems',
		label,
		placeholder: t('select'),
		options: NUMBER_OF_LIST_ITEMS_OPTIONS
	};
};
