'use client';

import React from 'react';
import {Text, Group, Badge, Divider, Flex} from '@mantine/core';
import {IAuditLogChangesContentProps} from '@settings/_lib/models/audit-log.interface';

const AuditLogChangesContent: React.FC<IAuditLogChangesContentProps> = ({
	modelChanges
}) => {
	const renderAddedValueBadge = ({
		after
	}: {
		after: string | number | boolean | Date | null | undefined;
	}) => (
		<Badge color="success" variant="light" size="lg" radius="sm">
			{String(after)}
		</Badge>
	);

	const renderRemovedValueBadge = ({
		before
	}: {
		before: string | number | boolean | Date | null | undefined;
	}) => (
		<Badge color="red" variant="light" size="lg" radius="sm">
			<Text td="line-through">{String(before)}</Text>
		</Badge>
	);

	const renderBeforeAfterBadges = ({
		before,
		after
	}: {
		before: string | number | boolean | Date | null | undefined;
		after: string | number | boolean | Date | null | undefined;
	}) => (
		<>
			<Badge color="red" variant="light" size="lg" radius="sm">
				<Text td="line-through">{String(before)}</Text>
			</Badge>
			<Badge color="green" variant="light" size="lg" radius="sm">
				{String(after)}
			</Badge>
		</>
	);

	return (
		<Flex direction="column" gap="sm">
			{modelChanges.map(({key, mode, before, after}, index) => (
				<div key={index}>
					<Group mb="xs">
						<Text size="md" c="gray.7">
							{key}
						</Text>
					</Group>
					<Group align="flex-start">
						{mode === 'added' && renderAddedValueBadge({after})}
						{mode === 'removed' &&
							renderRemovedValueBadge({before})}
						{mode === 'modified' &&
							renderBeforeAfterBadges({before, after})}
					</Group>

					{index < modelChanges.length - 1 && <Divider my="sm" />}
				</div>
			))}
		</Flex>
	);
};

export default AuditLogChangesContent;
