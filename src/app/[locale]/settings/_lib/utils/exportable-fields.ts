import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';

export const getExportableFieldSchema = ({
	fieldId
}: {
	fieldId: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'exportable_field',
		size: 'xs',
		radius: 'sm',
		options: [{label: '', value: fieldId, id: fieldId}]
	};
};
