import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {FunctionComponent} from 'react';

export const getOfferLetterNameSchema = ({
	t,
	disabled
}: {
	t: ITranslateFunction;
	disabled?: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		label: t('offer_letter_name'),
		name: 'name',
		placeholder: t('enter'),
		disabled,
		validations: [
			{
				rule: 'required'
			}
		]
	};
};

export const getOfferLetterEditorSchema = ({
	t,
	disabled = false
}: {
	t: ITranslateFunction;
	disabled?: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT_EDITOR,
		component: KbEditor as FunctionComponent<{schema: InputSchema}>,
		name: 'content',
		disabled,
		validations: [
			{
				rule: 'required'
			},
			{
				rule: 'min',
				value: 50,
				message: t('offer_letter_content_min_validation', {min: 50})
			}
		]
	};
};
