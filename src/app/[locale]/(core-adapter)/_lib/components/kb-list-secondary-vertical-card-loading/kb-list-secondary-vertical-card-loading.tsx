import {
	Card,
	Flex,
	GridCol,
	Grid,
	Skeleton,
	Stack,
	GridColProps,
	Box
} from '@mantine/core';
import React from 'react';

export const KbListSecondaryVerticalCardLoading = ({
	numberOfCards = 9,
	span = {xs: 12, sm: 6, md: 6, lg: 4}
}: {
	numberOfCards?: number;
	span?: GridColProps['span'];
}): React.ReactNode => {
	return (
		<Grid gutter="sm">
			{[...Array(numberOfCards)].map((_, index) => (
				<GridCol span={span} key={index}>
					<Card withBorder p={0} radius="lg" shadow="sm" w="100%">
						<Flex direction="column" gap="sm" w="100%" h="100%">
							<Box w="100%" h={100} p="md">
								<Skeleton height={100} radius="md" />
							</Box>
							<Box p="md" pb={0}>
								<Stack gap={6}>
									<Skeleton
										height={14}
										width="70%"
										radius="sm"
									/>
									<Skeleton
										height={10}
										width="50%"
										radius="sm"
									/>
								</Stack>
							</Box>
							<Flex
								justify="flex-start"
								align="center"
								gap="xs"
								p="md"
							>
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
							</Flex>
						</Flex>
					</Card>
				</GridCol>
			))}
		</Grid>
	);
};
