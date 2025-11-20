import {Skeleton, Stack, Group, Card} from '@mantine/core';
import {ReactNode} from 'react';

export const ExportableFieldsSkeleton = (): ReactNode => {
	return (
		<Stack gap="sm">
			{Array.from({length: 20}).map((_, index) => (
				<Card key={index} radius="sm">
					<Group px="md">
						{/* Checkbox skeleton */}
						<Skeleton height={20} width="20px" />

						{/* Label skeleton */}
						<Skeleton height={16} width="30%" />
					</Group>
				</Card>
			))}
		</Stack>
	);
};
