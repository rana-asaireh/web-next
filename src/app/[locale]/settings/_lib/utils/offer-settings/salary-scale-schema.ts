import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {ISalaryScaleLevel} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';

/**
 * Creates and returns an `InputSchema` for the level name text input field.
 *
 * @param {ITranslateFunction} params.t - The translation function used for labels.
 * @param {number} params.index - The index of the level in the array.
 * @returns {InputSchema} An `InputSchema` object configured for a text input.
 */
export const getLevelNameSchema = ({t, index}: {t: ITranslateFunction; index: number}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		label: `${t('level_with_number', {number: index + 1})}`,
		name: `levels.${index}.name`,
		placeholder: t('level_name'),
		validations: [{rule: 'required'}, {rule: 'max', value: 256}]
	};
};
export const getSalaryScaleUnitFormSchema = ({
	t,
	selectedParentUnit,
	selectedLevelIndex
}: {
	t: ITranslateFunction;
	selectedParentUnit: ISalaryScaleLevel | null;
	selectedLevelIndex: number;
}): InputSchema[] => {
	const shouldRenderParent = selectedLevelIndex !== 0 && selectedLevelIndex !== -1;

	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'level',
			label: t('choose_level'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			isDebounced: true,
			dropdownConfig: {
				api: SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS
			},
			options: ({data}) => {
				return (data as ISalaryScaleLevel[]).map((item, index) => ({
					id: item?._id,
					value: item?._id,
					label: item?.name,
					index
				}));
			}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'unit_name_ar',
			label: t('unit_name_ar'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'unit_name_en',
			label: t('unit_name_en'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		...(shouldRenderParent
			? [
					{
						inputType: INPUT_TYPE.DROPDOWN,
						SWRConfig,
						name: 'parent',
						label: t('parent'),
						placeholder: t('select'),
						isDebounced: true,
						options: () => {
							const {units} = selectedParentUnit || {units: []};

							return units.map(({_id, name}) => ({
								id: _id,
								value: _id,
								label: name
							}));
						}
					} as InputSchema
				]
			: []),
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'approvers',
			label: t('approvers'),
			placeholder: t('select'),
			isDebounced: true,
			multiselect: true,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_ADMINS_LIST,
				searchTermKey: 'name'
			},
			options: ({data}) => {
				return (data as {_id: number; full_name: string}[]).map(({_id, full_name}) => ({
					id: _id,
					value: _id,
					label: full_name
				}));
			}
		}
	];
};
