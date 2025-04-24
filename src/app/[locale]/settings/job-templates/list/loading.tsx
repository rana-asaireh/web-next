import {Card, Flex, Grid, GridCol, Group, Skeleton} from '@mantine/core';

const JobTemplatesLoading = (): React.ReactNode => {
	return (
		<Grid gutter="sm">
			{[...Array(6)].map((_, index) => (
				<GridCol key={index} span={{sm: 6, lg: 4}}>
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
export default JobTemplatesLoading;
