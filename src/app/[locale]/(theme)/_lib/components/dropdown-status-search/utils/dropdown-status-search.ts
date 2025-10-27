import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getDefaultOptions = ({
	t
}: {
	t: ITranslateFunction;
}): IKbOption[] => [
	{id: 'all', value: 'all', label: t('all')},
	{id: 'active', value: 'active', label: t('active')},
	{id: 'deleted', value: 'deleted', label: t('deleted')}
];

export const getDropdownDynamicStatusSearchSchema = ({
	t,
	options,
	name,
	clearable
}: {
	t: ITranslateFunction;
	options?: IKbOption[];
	name: string;
	clearable?: boolean;
}): InputSchema => {
	return {
		name,
		clearable,
		inputType: INPUT_TYPE.SELECT,
		SWRConfig,
		placeholder: t('select'),
		options: options || getDefaultOptions({t}),
		searchable: false
	};
};
