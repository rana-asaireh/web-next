import {KbTableLoading} from '@bloovo/web-core/ui';
import {Flex, Skeleton, Stack} from '@mantine/core';
import React, {ReactNode} from 'react';

const AuditLogLoading = (): ReactNode => {
	return (
		<Stack gap="md">
			<Skeleton height={45} />
			<KbTableLoading />
			<Flex justify="flex-end" gap="md">
				<Skeleton height={35} width={60} />
				<Skeleton height={35} width={60} />
			</Flex>
		</Stack>
	);
};

export default AuditLogLoading;
