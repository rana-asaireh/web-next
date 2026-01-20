import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbModalSchema, InputSchema} from '@bloovo/web-core/ui';

export const getInputSchema = (t: (key: string) => string): InputSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'translations.EN.name',
		label: t('template_en_name'),
		placeholder: t('template_en_name'),
		validations: [
			{
				rule: 'required'
			}
		]
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'translations.AR.name',
		label: t('template_ar_name'),
		placeholder: t('template_ar_name'),
		validations: [
			{
				rule: 'required'
			}
		]
	}
];

export const getModalSchema = (t: (key: string) => string): IKbModalSchema => ({
	title: t('create_new_template'),
	type: 'submit',
	closeIcon: true,
	closeLabel: t('close'),
	submitLabel: t('submit')
});
