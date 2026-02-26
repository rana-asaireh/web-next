import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getGraduateSearchCardActionsSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'company',
			label: t('company'),
			placeholder: t('select'),
			searchable: true,
			validations: [{rule: 'required'}],
			SWRConfig
		},
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			name: 'note',
			resize: 'vertical',
			label: t('note'),
			placeholder: t('enter')
		}
	];
};
