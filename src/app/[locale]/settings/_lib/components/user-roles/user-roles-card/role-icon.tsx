import {Center, useMantineTheme} from '@mantine/core';
import {IconKey} from '@tabler/icons-react';
import {ReactNode} from 'react';
import {ROLE_ICON_MAP} from '@settings/_lib/constants/constants';

const RoleIcon = ({icon, bg}: {icon?: string; bg?: string}): ReactNode => {
	const theme = useMantineTheme();

	const Icon = (icon && ROLE_ICON_MAP[icon]) || IconKey;

	return (
		<Center bg={bg} h="64" w="68" bdrs="md">
			<Icon color={theme.colors.primary[6]} size={30} />
		</Center>
	);
};

export default RoleIcon;
