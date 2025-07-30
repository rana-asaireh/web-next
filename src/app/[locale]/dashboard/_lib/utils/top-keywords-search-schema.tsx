import {IconSearch} from '@tabler/icons-react';
import {IconSizeValues} from '@bloovo/web-core/theme';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';

export const getTopSearchPrimaryInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'search',
			placeholder: t('search'),
			leftSection: <IconSearch size={IconSizeValues.lg} />
		}
	];
};
