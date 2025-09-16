import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';

export const getAddNewRoleButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('add_new_button'),
		fullWidth: true,
		leftSection: <IconPlus size={20} stroke={2} />,
		size: 'lg'
	};
};
