import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

const getDefaultOptions = ({t}: {t: ITranslateFunction}) => [
	{id: 'all', value: 'all', label: t('all')},
	{id: 'active', value: 'active', label: t('active')},
	{id: 'inactive', value: 'deleted', label: t('inactive')}
];

export const getDropdownDynamicStatusSearchSchema = ({
	t,
	options,
	name,
	searchable = true
}: {
	t: ITranslateFunction;
	options?: IKbOption[];
	name: string;
	searchable?: boolean;
}): InputSchema => {
	return {
		name,
		clearable: true,
		inputType: INPUT_TYPE.SELECT,
		SWRConfig,
		placeholder: t('select'),
		options: options || getDefaultOptions({t}),
		searchable: searchable
	};
};
