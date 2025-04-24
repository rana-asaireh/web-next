import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {IconChevronDown} from '@tabler/icons-react';
import {IJbPrimaryFiltersSchema} from '../ui/components/jb-primary-filter/models/jb-primary-filter.interface';

export const listStatusDropdownSchema = ({
	t
}: {
	t: (_key: string) => string;
}): IJbPrimaryFiltersSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			name: 'status',
			accordianLabel: '',
			placeholder: t('status'),
			rightSection: <IconChevronDown size={20} />,
			clearable: true,
			options: []
		}
	];
};
