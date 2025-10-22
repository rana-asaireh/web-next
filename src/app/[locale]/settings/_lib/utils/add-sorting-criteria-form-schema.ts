import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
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
			label: 'Select Criteria',
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			searchable: false,
			options: ({data}) => {
				return (
					data?.map?.((role: ISortingCriteriaItem) => ({
						label: getFieldTranslation({
							field: role,
							locale
						}),
						value: role?._id,
						id: role?._id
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
