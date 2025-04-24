import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

export const getLocationSchemaForm = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			name: 'translations.AR.name',
			valuePath: 'translations.AR.name',
			label: t('name_ar'),
			placeholder: t('name_ar_placeholder'),
			inputType: INPUT_TYPE.TEXT,
			validations: [{rule: 'required'}]
		},
		{
			name: 'translations.EN.name',
			valuePath: 'translations.EN.name',
			label: t('name_en'),
			placeholder: t('name_en_placeholder'),
			inputType: INPUT_TYPE.TEXT,
			validations: [{rule: 'required'}]
		},
		{
			name: 'mapLocation',
			valuePath: 'mapLocation',
			label: t('address'),
			placeholder: t('enter'),
			inputType: INPUT_TYPE.TEXT,
			isDebounced: true,
			validations: [{rule: 'required'}]
		}
	];
};
