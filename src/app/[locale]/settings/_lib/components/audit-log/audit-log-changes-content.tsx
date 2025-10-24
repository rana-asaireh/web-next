'use client';

import React from 'react';
import {Text, Group, Badge, Divider, Flex} from '@mantine/core';
import {capitalizeFirst} from '@core-adapter/_lib/utils/string';
import {
	BeforeAfter,
	ChangeMode,
	IAuditLogChangesContentProps
} from '@settings/_lib/models/audit-log.interface';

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

	const renderBadges = ({
		mode,
		before,
		after
	}: {
		mode: ChangeMode;
		before: BeforeAfter;
		after: BeforeAfter;
	}) => {
		const badges = {
			added: renderAddedValueBadge({after}),
			removed: renderRemovedValueBadge({before}),
			modified: renderBeforeAfterBadges({before, after})
		};

		return badges[mode as keyof typeof badges];
	};

	return (
		<Flex direction="column" gap="sm">
			{modelChanges.map(({key, mode, before, after, indexes}, index) => (
				<div key={index}>
					<Group mb="xs">
						<Text size="md" c="gray.7">
							{capitalizeFirst(key)}
						</Text>
						{indexes && indexes.length > 0 && (
							<Text size="md" c="gray.6">
								@ {indexes.join(',')}
							</Text>
						)}
					</Group>
					<Group align="flex-start">
						{renderBadges({
							mode: mode as ChangeMode,
							before: before as BeforeAfter,
							after: after as BeforeAfter
						})}
					</Group>

					{index < modelChanges.length - 1 && <Divider my="sm" />}
				</div>
			))}
		</Flex>
	);
};

export default AuditLogChangesContent;
