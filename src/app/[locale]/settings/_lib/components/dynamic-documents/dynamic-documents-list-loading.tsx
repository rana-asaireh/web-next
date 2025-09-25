import {Box, Flex, Grid, Group, Skeleton, Stack} from '@mantine/core';
import {ReactElement} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

export const DynamicDocumentsListLoading = (): ReactElement[] => {
	return Array.from({length: 10}).map((_, idx) => (
		<Grid.Col key={idx} span={{base: 12, md: 6}}>
			<KbListPrimaryCard>
				<Flex justify="space-between" align="center" wrap="wrap">
					<Group gap="sm">
						<Box
							bg={'#5628c31A'}
							p={'sm'}
							bdrs={'md'}
							h={40}
							w={40}
							style={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center'
							}}
						>
							<Skeleton height={24} width={24} radius="xl" />
						</Box>
						<Stack gap={0}>
							<Skeleton
								height={16}
								width={180}
								radius="sm"
								mb={4}
							/>
							<Group gap={2}>
								<Skeleton height={12} width={180} radius="sm" />
							</Group>
						</Stack>
					</Group>
					<Group gap="xs">
						<Flex gap="sm">
							<Skeleton height={32} width={80} radius="md" />
						</Flex>
					</Group>
				</Flex>
			</KbListPrimaryCard>
		</Grid.Col>
	));
};
