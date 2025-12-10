import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbTableHead, InputSchema} from '@bloovo/web-core/ui';
import {ISalaryScaleLevel} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {KbSaudiRiyal} from '@core-adapter/_lib/components/kb-saudi-riyal/kb-saudi-riyal';

export const getSalaryRangeTableHeadSchema = ({
	t,
	salaryScaleLevels
}: {
	t: ITranslateFunction;
	salaryScaleLevels?: ISalaryScaleLevel[];
}): IKbTableHead => {
	if (!salaryScaleLevels) {
		return [];
	}
	const columns: IKbTableHead =
		salaryScaleLevels?.map((level) => ({
			value: level.name,
			key: level.name
		})) || [];
	columns.push({key: 'range', value: t('range')});
	columns.push({key: 'range', value: <KbSaudiRiyal t={t} labelSchema={{label: 'range', fz: 'md', fw: 'normal'}} />});
	columns.push({key: 'actions', value: t('actions')});

	return columns;
};
export const getCreateSalaryRangeSchema = (): InputSchema => {
	return {
		inputType: INPUT_TYPE.RANGE_SLIDER,
		name: 'range',
		min: 0,
		max: 1000000,
		showRangeNumberInput: true,
		rangeNameFrom: 'range_from',
		rangeNameTo: 'range_to'
	};
};

export const getSalaryRangePosition = ({t}: {t: ITranslateFunction}): InputSchema[] => {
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
			label: <KbSaudiRiyal t={t} labelSchema={{label: 'min_salary'}} />,

			placeholder: t('enter')
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'max',
			label: <KbSaudiRiyal t={t} labelSchema={{label: 'max_salary'}} />,
			placeholder: t('enter')
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'average',
			label: <KbSaudiRiyal t={t} labelSchema={{label: 'average_salary'}} />,
			placeholder: t('enter')
		}
	];
};
