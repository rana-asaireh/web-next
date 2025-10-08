import {InputSchema, KbDropdownByApi} from '@bloovo/web-core/ui';
import {REMINDERS_API_LINKS} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';

const getUnitOptions = ({t}: {t: ITranslateFunction}) => [
	{id: 'hour', value: 'hour', label: t('hour')},
	{id: 'day', value: 'day', label: t('day')},
	{id: 'month', value: 'month', label: t('month')},
	{id: 'year', value: 'year', label: t('year')}
];
const getValues = (length = 30) => {
	return Array.from({length}, (_, i) => {
		const num = i + 1;

		return {id: `${num}`, value: num, label: num};
	});
};
export const getActionSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			name: 'action',
			label: t('action'),
			placeholder: t('select'),
			component: KbDropdownByApi,
			fetchByApi: {
				api: REMINDERS_API_LINKS.REMINDERS_ACTIONS_API,
				translationKey: 'action'
			},
			validations: [{rule: 'required'}],
			SWRConfig,
			columnsSpan: 12
		}
	];
};
export const getStartFromSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			label: t('hour_day_month'),
			name: 'start_from.unit',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: getUnitOptions({t}),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.SELECT,
			autosize: true,
			label: t('start_from_value'),
			name: 'start_from.value',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: getValues(),
			validations: [{rule: 'required'}]
		}
	];
};

export const getRepeatSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			autosize: true,
			label: t('hour_day_month'),
			name: 'frequency.unit',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: getUnitOptions({t}),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.SELECT,
			autosize: true,
			label: t('time_value'),
			name: 'frequency.value',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: getValues(),
			validations: [{rule: 'required'}]
		}
	];
};
export const getLimitSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			autosize: true,
			label: t('limit'),
			name: 'limit',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: getValues(5),
			validations: [{rule: 'required'}]
		},
		{
			name: 'enabled',
			inputType: INPUT_TYPE.SWITCH,
			label: t('enabled'),
			size: 'sm'
		}
	];
};
