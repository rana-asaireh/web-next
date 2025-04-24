import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IJbOption} from '@core/ui/components/models/input-base.interface';

const getDefaultOptions = ({t}: {t: ITranslateFunction}) => [
	{id: 'all', value: 'all', label: t('all')},
	{id: 'active', value: 'active', label: t('active')},
	{id: 'inactive', value: 'deleted', label: t('inactive')}
];

export const getDropdownDynamicStatusSearchSchema = ({
	t,
	options,
	name
}: {
	t: ITranslateFunction;
	options?: IJbOption[];
	name: string;
}): InputSchema => {
	return {
		name,
		clearable: false,
		inputType: INPUT_TYPE.SELECT,
		placeholder: t('select'),
		options: options || getDefaultOptions({t})
	};
};
