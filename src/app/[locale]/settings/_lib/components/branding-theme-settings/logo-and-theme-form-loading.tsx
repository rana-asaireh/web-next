import React, {ReactNode} from 'react';
import {Skeleton, SimpleGrid, Group, Stack} from '@mantine/core';

const LogoAndThemeFormLoading = (): ReactNode => {
	return (
		<Stack>
			<Skeleton height={40} />

			<Stack mt="md" gap="md">
				{Array.from({length: 2}).map((_, i) => (
					<Skeleton key={`field-${i}`} height={60} />
				))}
			</Stack>

			<SimpleGrid cols={2} mt="md" spacing="md">
				{Array.from({length: 4}).map((_, i) => (
					<Skeleton key={`grid-${i}`} height={60} />
				))}
			</SimpleGrid>

			<Group mt="xl" justify="flex-end">
				<Skeleton key="submit-button" height={40} width={100} />
			</Group>
		</Stack>
	);
};

export default LogoAndThemeFormLoading;
