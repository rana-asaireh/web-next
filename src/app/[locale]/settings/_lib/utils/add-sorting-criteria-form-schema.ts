import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {SORTING_CRITERIA_LINKS} from '@settings/_lib/constants/api';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {ISortingCriteriaItem} from '@settings/_lib/models/sorting-criteria.interface';

export const getAddSortingCriteriaFormSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'name',
			label: t('select_criteria'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			searchable: false,
			options: ({data}) => {
				return (
					data?.map?.(
						(criteria: ISortingCriteriaItem): IKbOption => ({
							label: getFieldTranslation({
								field: criteria,
								locale
							}),
							value: criteria?.name,
							id: criteria?.name
						})
					) || []
				);
			},
			clearable: true,
			isDebounced: true,
			dropdownConfig: {
				api: SORTING_CRITERIA_LINKS.GET_SORTING_CRITERIA_API
			}
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			label: t('percent'),
			name: 'percent',
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required'
				}
			],
			max: 100
		}
	];
};
export const getInputSchemaListItem = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.NUMBER,
		name: 'percent',
		placeholder: t('enter'),
		max: 100,
		min: 0
	}
];
