import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {FunctionComponent} from 'react';

/**
 * Returns the input schema for the survey layout create / update form.
 */
export const getSurveyLayoutFormSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('layout_name_of_layout'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.SWITCH,
			name: 'active',
			label: t('layout_status_toggle_label')
		},
		{
			name: 'content',
			inputType: INPUT_TYPE.TEXT_EDITOR,
			component: KbEditor as FunctionComponent<{schema: InputSchema}>,
			columnsSpan: 12,
			validations: [{rule: 'required'}]
		}
	];
};
