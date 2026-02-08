import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getStageBuilderTemplateInputSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'translations.AR.name',
		label: t('templates.ar_name'),
		placeholder: t('templates.ar_name'),
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'translations.EN.name',
		label: t('templates.en_name'),
		placeholder: t('templates.en_name'),
		validations: [{rule: 'required'}]
	}
];
