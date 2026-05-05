import {Skeleton, Stack, Group, Card} from '@mantine/core';
import {ReactNode} from 'react';

export const JobCustomizationFieldsSkeleton = ({
	showDisableFieldsToggle = false
}: {
	showDisableFieldsToggle?: boolean;
}): ReactNode => {
	return (
		<Stack gap="sm">
			<Card radius="sm">
				<Group justify="space-between">
					<Skeleton height={22} width="45%" />
					{showDisableFieldsToggle && <Skeleton height={16} width="70px" />}
				</Group>
			</Card>
			{Array.from({length: 20}).map((_, index) => (
				<Card key={index} radius="sm">
					<Group px="md">
						<Skeleton height={20} width="20px" />
						<Skeleton height={16} width="30%" />
						{showDisableFieldsToggle && <Skeleton height={18} width="34px" radius="xl" ml="auto" />}
					</Group>
				</Card>
			))}
		</Stack>
	);
};
