'use client';

import {Flex, Loader} from '@mantine/core';
import {PRIMARY_COLOR} from '@theme/_lib/utils/theme.constant';

export default function PageLoading(): React.ReactNode {
	return (
		<Flex justify="center" align="center" mih="100vh">
			<Loader variant="dots" color={PRIMARY_COLOR} size="lg" />
		</Flex>
	);
}
