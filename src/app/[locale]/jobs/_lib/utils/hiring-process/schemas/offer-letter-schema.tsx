import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {INPUT_TYPE, SALARY_LIMIT} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {FunctionComponent} from 'react';

export const getOfferLetterEditorSchema = (): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT_EDITOR,
			component: KbEditor as FunctionComponent<{schema: InputSchema}>,
			name: 'offer_letter'
		}
	];
};

export const getOfferLetterBaseSalarySchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.NUMBER,
		label: t('offer_letter_base_salary'),
		placeholder: t('enter'),
		name: 'offer_letter_base_salary',
		min: 1,
		isDebounced: true,
		max: SALARY_LIMIT
	};
};
