import {IKbButton} from '@bloovo/web-core/ui';
import {IconFilter} from '@tabler/icons-react';

export const getDefaultFilterButtonSchema = (): IKbButton => {
	return {
		size: 'lg',
		leftSection: <IconFilter size="16px" />,
		rightSection: null,
		radius: 'md',
		variant: 'light'
	};
};
