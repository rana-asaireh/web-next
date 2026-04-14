import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbModalSchema, InputSchema} from '@bloovo/web-core/ui';

export const getFolderInputSchema = ({t}: {t: ITranslateFunction}): InputSchema => ({
	inputType: INPUT_TYPE.TEXT,
	name: 'name',
	label: t('folder_name'),
	placeholder: t('enter'),
	validations: [
		{
			rule: 'required'
		}
	]
});

export const getFolderModalSchema = ({
	t,
	modalTitle,
	submitLabel
}: {
	t: ITranslateFunction;
	modalTitle: string;
	submitLabel: string;
}): IKbModalSchema => ({
	title: modalTitle,
	type: 'submit',
	closeIcon: true,
	closeLabel: t('close'),
	submitLabel
});
