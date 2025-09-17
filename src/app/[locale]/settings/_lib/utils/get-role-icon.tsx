import {Center, useMantineTheme} from '@mantine/core';
import {
	IconUser,
	IconUserShare,
	IconUserDown,
	IconUserPlus,
	IconKey
} from '@tabler/icons-react';
import {FC, ReactNode} from 'react';

const GetRoleIcon = ({icon, bg}: {icon?: string; bg?: string}): ReactNode => {
	const theme = useMantineTheme();
	const _roleIcon: Record<string, FC> = {
		'ri-user-2-fill': IconUser,
		'ri-user-voice-fill': IconUserShare,
		'ri-user-received-2-fill': IconUserDown,
		'ri-user-add-fill': IconUserPlus
	};

	const Icon = (icon && _roleIcon[icon]) || IconKey;

	return (
		<Center bg={bg} h="64" w="68" bdrs="md">
			<Icon color={theme.colors.primary[6]} />
		</Center>
	);
};

export default GetRoleIcon;
// <IconUser />
// <IconUserVoice />
// <IconUserImport />
// <IconUserPlus />
//<IconKey/>
