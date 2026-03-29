import {InputSchema} from '@bloovo/web-core/ui';
import {fontSizeControlItems, INPUT_TYPE} from '@bloovo/web-core/constants';
import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {FunctionComponent} from 'react';

export const getEvaluationFormLayoutsSchema = ({t}: {t: (_key: string) => string}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('name'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.SWITCH,
			name: 'active',
			label: t('layout_status_toggle_label')
		},
		{
			name: 'content',
			validations: [{rule: 'required'}],
			inputType: INPUT_TYPE.TEXT_EDITOR,
			component: KbEditor as FunctionComponent<{schema: InputSchema}>,
			columnsSpan: 12,
			excludedToolbarItems: [fontSizeControlItems]
		}
	];
};
