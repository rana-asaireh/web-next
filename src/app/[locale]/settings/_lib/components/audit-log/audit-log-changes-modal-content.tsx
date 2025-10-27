'use client';

import React from 'react';
import {Text, Group, Badge, Divider, Flex} from '@mantine/core';
import {
	AuditLogFieldValue,
	AuditLogChangeMode,
	IAuditLogChangesModalContentProps
} from '@settings/_lib/models/audit-log.interface';

const AuditLogChangesModalContent: React.FC<
	IAuditLogChangesModalContentProps
> = ({modelChanges}) => {
	const ValueBadge = ({
		value,
		color,
		strikethrough = false
	}: {
		value: string | number | boolean | Date | null | undefined;
		color: string;
		strikethrough?: boolean;
	}) => (
		<Badge color={color} variant="light" size="lg" radius="sm">
			<Text
				td={strikethrough ? 'line-through' : undefined}
				tt="none"
				maw="100%"
			>
				{String(value)}
			</Text>
		</Badge>
	);

	const renderBadges = ({
		mode,
		before,
		after
	}: {
		mode: AuditLogChangeMode;
		before: AuditLogFieldValue;
		after: AuditLogFieldValue;
	}) => {
		const badges = {
			added: <ValueBadge value={after} color="success" />,
			removed: (
				<ValueBadge value={before} color="red" strikethrough={true} />
			),
			modified: (
				<>
					<ValueBadge value={before} color="red" strikethrough />
					<ValueBadge value={after} color="success" />
				</>
			)
		};

		return badges[mode as keyof typeof badges];
	};

	return (
		<Flex direction="column" gap="sm">
			{modelChanges.map(({key, mode, before, after, indexes}, index) => (
				<div key={index}>
					<Group mb="xs">
						<Text size="md" c="gray.7" tt="capitalize">
							{key}
						</Text>
						{indexes && indexes.length > 0 && (
							<Text size="md" c="gray.6">
								@ {indexes.join(',')}
							</Text>
						)}
					</Group>
					<Group align="flex-start">
						{renderBadges({
							mode: mode as AuditLogChangeMode,
							before: before as AuditLogFieldValue,
							after: after as AuditLogFieldValue
						})}
					</Group>

					{index < modelChanges.length - 1 && <Divider my="sm" />}
				</div>
			))}
		</Flex>
	);
};

export default AuditLogChangesModalContent;
