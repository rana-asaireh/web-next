'use client';

import React from 'react';
import {Flex, Group, Skeleton} from '@mantine/core';

const AuditLogChangesSkeleton: React.FC = () => {
	return (
		<Flex direction="column" gap="sm">
			{[1, 2, 3].map((index) => (
				<div key={index}>
					<Group mb="xs">
						<Skeleton height={20} width={120} radius="sm" />
					</Group>

					<Group align="flex-start" gap="xs">
						<Skeleton height={32} width={100} radius="sm" />
						<Skeleton height={32} width={80} radius="sm" />
					</Group>

					{index < 3 && <Skeleton height={1} width="100%" mt="md" />}
				</div>
			))}
		</Flex>
	);
};

export default AuditLogChangesSkeleton;
