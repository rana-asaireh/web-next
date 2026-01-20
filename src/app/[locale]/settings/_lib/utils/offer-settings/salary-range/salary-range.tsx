import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {ISalaryScaleLevel} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {MAX_SALARY_RANGE_VALUE} from '@settings/_lib/constants/constants';
import {Box, Text} from '@mantine/core';
import {KbCurrencyDisplay} from '@core-adapter/_lib/components/kb-currency-display/kb-currency-display';

export const getSalaryRangeTableHead = ({
	t,
	salaryScaleLevels,
	salaryScaleRangePermission
}: {
	t: ITranslateFunction;
	salaryScaleLevels?: ISalaryScaleLevel[];
	salaryScaleRangePermission?: string[];
}): ({value: string; key: string} | {key: string; value: React.JSX.Element})[] => {
	if (!salaryScaleLevels) {
		return [];
	}

	return [
		...(salaryScaleLevels?.map(({name}) => ({
			value: name,
			key: name
		})) || []),
		{
			key: 'range',
			value: <KbCurrencyDisplay t={t} labelSchema={{label: 'range', fz: 'md', fw: 'normal'}} />
		},
		salaryScaleRangePermission &&
			salaryScaleRangePermission?.length > 0 && {
				key: 'actions',
				value: (
					<Box w="100%">
						<Text ta={'end'}>{t('actions')}</Text>
					</Box>
				)
			}
	] as ({value: string; key: string} | {key: string; value: React.JSX.Element})[];
};
export const getCreateSalaryRangeSchema = (): InputSchema => {
	return {
		inputType: INPUT_TYPE.RANGE_SLIDER,
		name: 'range',
		min: 1,
		max: MAX_SALARY_RANGE_VALUE,
		showRangeNumberInput: true,
		rangeNameFrom: 'range_from',
		rangeNameTo: 'range_to',
		label: 'Range',
		filterConfig: {
			accordianLabel: 'salary_range',
			isFilterInput: true
		}
	};
};

export const getSalaryRangePositionSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('position_name'),
			placeholder: t('enter')
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'min',
			label: <KbCurrencyDisplay t={t} labelSchema={{label: 'min_salary'}} />,
			placeholder: t('enter'),
			validations: [
				{
					rule: 'lessThanField',
					message: t('min_must_be_less_than_max'),
					matchField: 'max',
					isWithValue: true
				}
			],
			min: 1,
			max: MAX_SALARY_RANGE_VALUE
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'max',
			label: <KbCurrencyDisplay t={t} labelSchema={{label: 'max_salary'}} />,
			placeholder: t('enter'),
			validations: [
				{
					rule: 'greaterThanField',
					message: t('max_must_be_greater_than_min'),
					matchField: 'min',
					isWithValue: true
				}
			],
			min: 1,
			max: MAX_SALARY_RANGE_VALUE
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'average',
			label: <KbCurrencyDisplay t={t} labelSchema={{label: 'average_salary'}} />,
			placeholder: t('enter'),
			validations: [
				{
					rule: 'greaterThanField',
					message: t('average_must_be_between_min_and_max'),
					matchField: 'min',
					isWithValue: true
				},
				{
					rule: 'lessThanField',
					message: t('average_must_be_between_min_and_max'),
					matchField: 'max',
					isWithValue: true
				}
			],
			min: 1,
			max: MAX_SALARY_RANGE_VALUE
		}
	];
};
