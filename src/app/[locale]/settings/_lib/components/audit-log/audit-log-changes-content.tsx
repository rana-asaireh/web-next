'use client';

import React from 'react';
import {Text, Group, Badge, Divider, Flex} from '@mantine/core';
import {ILogChangeItem} from '../../models/audit-log.interface';

interface IAuditLogChangesContentProps {
	modelChanges: ILogChangeItem[];
}

const AuditLogChangesContent: React.FC<IAuditLogChangesContentProps> = ({
	modelChanges
}) => {
	return (
		<Flex direction="column" gap="sm">
			{modelChanges.map((change, index) => (
				<div key={index}>
					<Group mb="xs">
						<Text size="md" c="gray.7">
							{change.key}
						</Text>
					</Group>
					<Group align="flex-start">
						{change.mode === 'added' && (
							<Badge
								color="success"
								variant="light"
								size="lg"
								radius="sm"
							>
								{String(change.after)}
							</Badge>
						)}

						{change.mode === 'removed' && (
							<Badge
								color="red"
								variant="light"
								size="lg"
								radius="sm"
							>
								<Text td="line-through">
									{String(change.before)}
								</Text>
							</Badge>
						)}

						{change.mode === 'modified' && (
							<>
								<Badge
									color="red"
									variant="light"
									size="lg"
									radius="sm"
								>
									<Text td="line-through">
										{String(change.before)}
									</Text>
								</Badge>
								<Badge
									color="green"
									variant="light"
									size="lg"
									radius="sm"
								>
									{String(change.after)}
								</Badge>
							</>
						)}
					</Group>

					{index < modelChanges.length - 1 && <Divider my="sm" />}
				</div>
			))}
		</Flex>
	);
};

export default AuditLogChangesContent;
