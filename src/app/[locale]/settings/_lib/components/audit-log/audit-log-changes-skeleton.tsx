'use client';

import React from 'react';
import {Flex, Group, Skeleton} from '@mantine/core';

const AuditLogChangesSkeleton: React.FC = () => {
	return (
		<Flex direction="column" gap="sm">
			{/* Render 3 skeleton items */}
			{[1, 2, 3].map((index) => (
				<div key={index}>
					{/* Field name skeleton */}
					<Group mb="xs">
						<Skeleton height={20} width={120} radius="sm" />
					</Group>

					{/* Change values skeleton */}
					<Group align="flex-start" gap="xs">
						<Skeleton height={32} width={100} radius="sm" />
						<Skeleton height={32} width={80} radius="sm" />
					</Group>

					{/* Divider skeleton (except for last item) */}
					{index < 3 && <Skeleton height={1} width="100%" mt="md" />}
				</div>
			))}
		</Flex>
	);
};

export default AuditLogChangesSkeleton;
