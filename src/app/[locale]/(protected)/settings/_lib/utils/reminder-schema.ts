import {IKbOption, InputSchema, TranslationDetails} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IActionData} from '@settings/_lib/models/reminders.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';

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
	t,
	remindersActionList,
	locale
}: {
	t: ITranslateFunction;
	remindersActionList?: IActionData[];
	locale: string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'action',
			label: t('action'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			SWRConfig,
			columnsSpan: 12,
			searchable: true,
			isDebounced: false,
			options: () => {
				return remindersActionList?.map((action) => {
					const {_id} = action;

					return {
						label: getFieldTranslation({
							field: action,
							locale,
							translationKey: 'action' as keyof TranslationDetails
						}),
						value: _id,
						id: _id
					};
				}) as IKbOption[];
			}
		}
	];
};
export const getStartFromSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			label: t('hour_day_month'),
			name: 'start_from.unit',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: () => getUnitOptions({t}),
			validations: [{rule: 'required'}],
			SWRConfig,
			isDebounced: false
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			autosize: true,
			label: t('start_from_value'),
			name: 'start_from.value',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			validations: [{rule: 'required'}],
			options: () => getValues(),
			SWRConfig,
			isDebounced: false
		}
	];
};

export const getRepeatSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			autosize: true,
			label: t('hour_day_month'),
			name: 'frequency.unit',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: () => getUnitOptions({t}),
			validations: [{rule: 'required'}],
			SWRConfig,
			isDebounced: false
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			autosize: true,
			label: t('time_value'),
			name: 'frequency.value',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: () => getValues(),
			validations: [{rule: 'required'}],
			SWRConfig,
			isDebounced: false
		}
	];
};
export const getLimitSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			label: t('limit'),
			name: 'limit',
			placeholder: t('select'),
			columnsSpan: {md: 6, base: 12},
			options: () => getValues(5),
			validations: [{rule: 'required'}],
			SWRConfig,
			isDebounced: false
		},
		{
			name: 'enabled',
			inputType: INPUT_TYPE.SWITCH,
			label: t('enabled'),
			size: 'sm'
		}
	];
};
