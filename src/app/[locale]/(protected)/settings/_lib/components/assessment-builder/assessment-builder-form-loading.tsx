import React from 'react';
import {Flex, Grid, Skeleton, Stack} from '@mantine/core';

const AssessmentBuilderFormLoading: React.FC = () => (
	<Grid>
		<Grid.Col span={{base: 12, md: 4}} h={{base: 'auto', md: '100vh'}}>
			<Skeleton height="100%" />
		</Grid.Col>
		<Grid.Col span={{base: 12, md: 8}}>
			<Stack>
				<Skeleton height="20px" w="200px" />
				<Skeleton height="150px" />
				<Skeleton height="20px" w="200px" />
				<Skeleton height="550px" />
			</Stack>

			<Flex mt="md" justify="flex-end">
				<Skeleton height="40px" w="100px" />
			</Flex>
		</Grid.Col>
	</Grid>
);

export default AssessmentBuilderFormLoading;
