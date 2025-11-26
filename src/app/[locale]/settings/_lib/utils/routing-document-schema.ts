import {IKbButton, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {FunctionComponent} from 'react';

export const getRoutingDocumentFormSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('name'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			name: 'content',
			validations: [{rule: 'required'}],
			inputType: INPUT_TYPE.TEXT_EDITOR,
			component: KbEditor as FunctionComponent<{schema: InputSchema}>,
			columnsSpan: 12
		}
	];
};
export const getBackButtonSchema = ({
	t
}: {
	t: (_key: string) => string;
}): IKbButton => {
	return {
		label: t('cancel'),
		type: 'button',
		fullWidth: false
	};
};
export const getPreviewButtonSchema = ({
	t,
	disabled
}: {
	t: (_key: string) => string;
	disabled: boolean;
}): IKbButton => {
	return {
		label: t('preview'),
		type: 'button',
		fullWidth: false,
		disabled
	};
};

export const getSubmitButtonSchema = ({
	submitLabel,
	isSubmitLoading,
	disabled
}: {
	submitLabel: string;
	isSubmitLoading: boolean;
	disabled: boolean;
}): IKbButton => {
	return {
		label: submitLabel,
		type: 'submit',
		fullWidth: false,
		loading: isSubmitLoading,
		disabled
	};
};
