import React, {ReactNode} from 'react';
import {ThemeIcon} from '@mantine/core';
import {IconMessage} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

const MainLayoutHeaderMessages = (): ReactNode => {
	return (
		<ThemeIcon
			visibleFrom="sm"
			size="2.5rem"
			radius="xl"
			bg="info.0"
			c={LAYOUT_COLORS.SUB_HEADING}
			className="cursor-pointer"
		>
			<IconMessage />
		</ThemeIcon>
	);
};

export default MainLayoutHeaderMessages;
