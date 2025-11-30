import {IKbButton, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {FunctionComponent} from 'react';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getOfferLetterFormSchema = ({t}: {t: (_key: string) => string}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('name'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT_EDITOR,
			name: 'content',
			validations: [{rule: 'required'}, {rule: 'min', value: 50}],
			component: KbEditor as FunctionComponent<{schema: InputSchema}>
		}
	];
};
export const getLevelsFormSchema = ({t}: {t: (_key: string) => string}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: '',
		placeholder: t('select'),
		SWRConfig,
		columnsSpan: 12,
		searchable: true,
		isDebounced: false
	};
};
export const getBackButtonSchema = ({t}: {t: (_key: string) => string}): IKbButton => {
	return {
		label: t('cancel'),
		fullWidth: false,
		variant: 'light'
	};
};
export const getPreviewButtonSchema = ({t, disabled}: {t: (_key: string) => string; disabled: boolean}): IKbButton => {
	return {
		label: t('preview'),
		fullWidth: false,
		disabled,
		variant: 'light'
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
