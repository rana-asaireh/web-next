import {Flex} from '@mantine/core';
import MainLayoutHeaderActionsBar from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-actions-bar';
import {ReactNode} from 'react';

const MainLayoutHeader = (): ReactNode => {
	return (
		<Flex w="100%" justify="space-between" align="center">
			<MainLayoutHeaderActionsBar />
		</Flex>
	);
};

export default MainLayoutHeader;
