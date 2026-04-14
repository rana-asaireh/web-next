import {Flex, Grid, GridCol, Skeleton} from '@mantine/core';
import React from 'react';

export const SkeletonList = (): React.ReactElement => {
	return (
		<Flex direction={'column'} gap={'md'} justify={'center'}>
			<Grid gutter={'md'}>
				<GridCol span={9}>
					<Skeleton h={36} radius="sm" />
				</GridCol>
				<GridCol span={2}>
					<Skeleton h={36} radius="sm" />
				</GridCol>
			</Grid>
			<Flex direction={'column'} gap={'sm'}>
				{Array.from({length: 10}).map((_, idx) => (
					<Grid key={idx} gutter={'md'}>
						<GridCol span={9}>
							<Flex align={'center'} bdrs={'sm'}>
								<Skeleton h={36} w={'100%'} radius="sm" />
							</Flex>
						</GridCol>
						<GridCol span={2}>
							<Skeleton h={36} radius="sm" />
						</GridCol>
						<GridCol span={1}>
							<Skeleton h={36} w={43} radius="sm" />
						</GridCol>
					</Grid>
				))}
			</Flex>
		</Flex>
	);
};
