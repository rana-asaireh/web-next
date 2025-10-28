import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {SORTING_CRITERIA_LINKS} from '@settings/_lib/constants/api';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {ISortingCriteriaItem} from '@settings/_lib/models/sorting-criteria.interface';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {FieldArrayWithId} from 'react-hook-form';

export const getAddSortingCriteriaFormSchema = ({
	t,
	locale,
	fields
}: {
	t: ITranslateFunction;
	locale: string;
	fields: FieldArrayWithId<{criteria: ISortingCriteriaItem[]}>[];
}): InputSchema[] => {
	const selectedNames = fields.map((field) => field.name);

	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'name',
			label: t('select_criteria'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			searchable: true,
			options: ({data}: IKbOptionsCallBackParams) => {
				return (
					data?.map?.((criteria, _index) => ({
						label: getFieldTranslation({
							field: criteria as ISortingCriteriaItem,
							locale
						}),
						value: (criteria as ISortingCriteriaItem)?.name,
						id: (criteria as ISortingCriteriaItem)?.name,
						disabled: selectedNames.includes(
							(criteria as ISortingCriteriaItem)?.name
						)
					})) || []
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
