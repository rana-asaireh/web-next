import React, {ReactNode} from 'react';
import {Drawer, MantineSize} from '@mantine/core';

export const JbDrawer = ({
	children,
	opened,
	position = 'right',
	size = '100%',
	withHeader = true,
	lockScroll = true,
	title,
	onClose
}: {
	children: ReactNode;
	opened: boolean;
	position?: 'left' | 'right';
	size?: MantineSize | string | number;
	withHeader: boolean;
	title?: string;
	onClose: () => void;
	lockScroll?: boolean;
}): ReactNode => {
	return (
		<Drawer.Root
			opened={opened}
			onClose={onClose}
			position={position}
			size={size}
			lockScroll={lockScroll} //Determines whether scroll should be locked
		>
			<Drawer.Overlay />
			<Drawer.Content>
				{withHeader && (
					<Drawer.Header>
						<Drawer.Title px="md">{title}</Drawer.Title>
						<Drawer.CloseButton />
					</Drawer.Header>
				)}
				<Drawer.Body p={0}> {children}</Drawer.Body>
			</Drawer.Content>
		</Drawer.Root>
	);
};

export default JbDrawer;
