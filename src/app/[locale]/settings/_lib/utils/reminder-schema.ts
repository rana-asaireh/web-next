import {InputSchema, KbDropdownByApi} from '@bloovo/web-core/ui';
import {REMINDERS_API_LINKS} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

const getUnitOptions = () => [
	{id: 'hour', value: 'hour', label: 'Hour'},
	{id: 'day', value: 'day', label: 'Day'},
	{id: 'month', value: 'month', label: 'Month'}
];
const getValues = (length = 30) => {
	return Array.from({length}, (_, i) => {
		const num = i + 1;

		return {id: `${num}`, value: `${num}`, label: num};
	});
};
export const getActionSchema = ({
	t
}: {
	t: (_key: string) => string;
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
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			label: t('hour_day_month'),
			name: 'startFromUnit',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: getUnitOptions(),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.SELECT,
			autosize: true,
			label: t('start_from_value'),
			name: 'startFromValue',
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
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			autosize: true,
			label: t('hour_day_month'),
			name: 'frequencyUnit',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: getUnitOptions(),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.SELECT,
			autosize: true,
			label: t('time_value'),
			name: 'frequencyValue',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: getValues(),
			validations: [{rule: 'required'}]
		}
	];
};
export const getLimitSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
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
