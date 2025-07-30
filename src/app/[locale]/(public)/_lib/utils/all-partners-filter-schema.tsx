import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbPrimaryFiltersSchema} from '@bloovo/web-core/ui';

export const getAllPartnersFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbPrimaryFiltersSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'employerName',
		accordianLabel: 'partner_name',
		placeholder: t('enter_partner_name'),
		isDebounced: true
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'country',
		accordianLabel: 'country',
		options: [],
		size: 'xs',
		isFilterInput: true
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'city',
		accordianLabel: 'city',
		options: [],
		size: 'xs',
		isFilterInput: true
	}
];
