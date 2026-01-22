import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbModalSchema, InputSchema} from '@bloovo/web-core/ui';

export const getStageTemplateENInputSchema = ({t}: {t: ITranslateFunction}): InputSchema => ({
	inputType: INPUT_TYPE.TEXT,
	name: 'translations.EN.name',
	label: t('template_en_name'),
	placeholder: t('template_en_name'),
	validations: [{rule: 'required'}]
});

export const getStageTemplateARInputSchema = ({t}: {t: ITranslateFunction}): InputSchema => ({
	inputType: INPUT_TYPE.TEXT,
	name: 'translations.AR.name',
	label: t('template_ar_name'),
	placeholder: t('template_ar_name'),
	validations: [{rule: 'required'}]
});

export const getModalStageTemplateSchema = (t: (key: string) => string, isCopy = false): IKbModalSchema => ({
	title: isCopy ? t('copy_template') : t('create_new_template'),
	type: 'submit',
	closeIcon: true,
	closeLabel: t('close'),
	submitLabel: t('submit')
});
