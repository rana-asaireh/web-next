import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getPermissionsFormSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		name: 'name',
		inputType: INPUT_TYPE.TEXT,
		label: t('role_name'),
		placeholder: t('role_name_placeholder'),
		columnsSpan: {base: 12, md: 6}
	}
];
