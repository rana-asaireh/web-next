import {Card, Flex, GridCol, Grid, Group, Skeleton} from '@mantine/core';

const JbListSecondaryCardLoading = (): React.ReactNode => {
	return (
		<Grid gutter="sm">
			{[...Array(9)].map((_, index) => (
				<GridCol span={{sm: 6, lg: 4}} key={index}>
					<Card withBorder p="md">
						<Flex justify="space-between">
							<Group wrap="nowrap">
								<Skeleton height={40} width={40} radius="sm" />
								<Skeleton height={8} width={150} radius="xl" />
							</Group>
							<Group gap="sm" wrap="nowrap">
								<Skeleton height={30} width={30} radius="sm" />
								<Skeleton height={30} width={30} radius="sm" />
							</Group>
						</Flex>
					</Card>
				</GridCol>
			))}
		</Grid>
	);
};
export default JbListSecondaryCardLoading;
