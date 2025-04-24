import React, {ReactNode} from 'react';
import {ThemeIcon} from '@mantine/core';
import {IconBell} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

const MainLayoutHeaderNotifications = (): ReactNode => {
	return (
		<ThemeIcon
			size="2.5rem"
			radius="xl"
			bg="info.0"
			c={LAYOUT_COLORS.SUB_HEADING}
			className="cursor-pointer"
		>
			<IconBell />
		</ThemeIcon>
	);
};

export default MainLayoutHeaderNotifications;
