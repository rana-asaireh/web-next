import React, {ReactNode} from 'react';
import {Skeleton, SimpleGrid, Group, Stack, Flex} from '@mantine/core';

const LogoAndThemeFormLoading = (): ReactNode => {
	return (
		<Stack>
			<Flex gap="md">
				{Array.from({length: 2}).map((_, i) => (
					<Skeleton
						key={`language-tab-${i}`}
						width={80}
						height={20}
					/>
				))}
			</Flex>

			<SimpleGrid cols={{base: 1, md: 2}} spacing="md">
				{Array.from({length: 2}).map((_, i) => (
					<Skeleton key={`field-${i}`} height={250} />
				))}
			</SimpleGrid>

			<SimpleGrid cols={{base: 1, md: 2}} spacing="md">
				{Array.from({length: 4}).map((_, i) => (
					<Skeleton key={`grid-${i}`} height={134} />
				))}
			</SimpleGrid>

			<Group mt="lg" justify="flex-end">
				<Skeleton key="submit-button" height={40} width={100} />
			</Group>
		</Stack>
	);
};

export default LogoAndThemeFormLoading;
