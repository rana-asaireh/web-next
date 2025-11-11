import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getPermissionsFormSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'name',
		inputType: INPUT_TYPE.TEXT,
		label: t('role_name'),
		placeholder: t('role_name_placeholder'),
		columnsSpan: {base: 12, md: 4},
		validations: [{rule: VALIDATION_RULES.REQUIRED}]
	};
};
