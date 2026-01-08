import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {ISalaryScaleLevel} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ADMINS_API_LINKS, SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';

export const getSalaryScaleUnitFormSchema = ({
	t,
	selectedParentUnits,
	selectedLevelIndex
}: {
	t: ITranslateFunction;
	selectedParentUnits: ISalaryScaleLevel | null;
	selectedLevelIndex: number;
}): InputSchema[] => {
	const shouldRenderParent = selectedLevelIndex !== 0 && selectedLevelIndex !== -1;
	const baseSchema: InputSchema[] = [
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
		}
	];

	if (shouldRenderParent) {
		baseSchema.push({
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'parent',
			label: t('parent'),
			placeholder: t('select'),
			isDebounced: true,
			options: () => {
				const {units} = selectedParentUnits || {units: []};

				return units.map((item) => ({
					id: item?._id,
					value: item?._id,
					label: item?.name
				}));
			}
		});
	}

	baseSchema.push({
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'approvers',
		label: t('approvers'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		isDebounced: true,
		multiselect: true,
		dropdownConfig: {
			api: ADMINS_API_LINKS.GET_ADMINS_LIST,
			searchTermKey: 'name'
		},
		options: ({data}) => {
			return (data as {_id: number; full_name: string}[]).map((item) => ({
				id: item?._id,
				value: item?._id,
				label: item?.full_name
			}));
		}
	});

	return baseSchema;
};
