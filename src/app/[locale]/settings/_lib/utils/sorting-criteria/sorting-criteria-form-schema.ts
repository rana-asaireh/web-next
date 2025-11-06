import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {ISortingCriteriaItem} from '@settings/_lib/models/sorting-criteria.interface';
import {FieldArrayWithId} from 'react-hook-form';

export const getSortingCriteriaFormSchema = ({
	t,
	locale,
	fields,
	sortingCriteria
}: {
	t: ITranslateFunction;
	locale: string;
	fields: FieldArrayWithId<{criteria: ISortingCriteriaItem[]}>[];
	sortingCriteria?: ISortingCriteriaItem[];
}): InputSchema[] => {
	const selectedNames = fields.map((field) => field.name);

	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'name',
			label: t('select_criteria'),
			validations: [{rule: 'required'}],
			searchable: true,
			options: () => {
				return (
					sortingCriteria?.map?.((criteria) => ({
						label:
							getFieldTranslation({
								field: criteria,
								locale
							}) || '',
						value: criteria.name || '',
						id: criteria.name || '',
						disabled: selectedNames.includes(criteria.name)
					})) || []
				);
			},
			clearable: true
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
			max: 100,
			min: 0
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
