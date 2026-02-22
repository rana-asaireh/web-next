import React, {ReactNode} from 'react';
import {Flex, Grid, Group, SimpleGrid, Skeleton, Stack} from '@mantine/core';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const GraduateCardLoading = () => {
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const canAdminPerformAction = isAllowedUserTypeToPerformAction({userTypes: [USER_TYPE.ADMIN]});

	return (
		<KbListPrimaryCard
			headerChildren={
				canAdminPerformAction && (
					<Flex justify="flex-end" w="100%" gap="sm">
						<Skeleton height={30} width={150} radius="sm" />
						<Skeleton height={30} width={30} radius="sm" />
						<Skeleton height={30} width={30} radius="sm" />
					</Flex>
				)
			}
		>
			<Grid gutter="xl" mt={canAdminPerformAction ? 'md' : 'auto'}>
				<Grid.Col span={{base: 12, lg: 6}}>
					<Group align="flex-start" wrap="nowrap">
						<Skeleton height={173} width={173} radius="md" />
						<Stack gap="xs" style={{flex: 1}}>
							<Skeleton height={24} width="70%" radius="xl" />
							<Skeleton height={16} width="40%" radius="xl" />
							<Group gap="xs" mt="md">
								<Skeleton height={20} width={80} radius="xl" />
								<Skeleton height={20} width={80} radius="xl" />
							</Group>
						</Stack>
					</Group>
				</Grid.Col>

				<Grid.Col span={{base: 12, lg: 3}}>
					<Stack>
						<Skeleton height={70} radius="md" />
						<Skeleton height={70} radius="md" />
					</Stack>
				</Grid.Col>

				<Grid.Col span={{base: 12, lg: 3}}>
					<Stack>
						<Skeleton height={20} width="80%" radius="xl" />
						<Skeleton height={20} width="60%" radius="xl" />
						<Skeleton height={20} width="70%" radius="xl" />
					</Stack>
				</Grid.Col>
			</Grid>
		</KbListPrimaryCard>
	);
};

const GraduateSearchListLoading = (): ReactNode => {
	return (
		<SimpleGrid cols={1}>
			{Array.from({length: 10}).map((_, index) => (
				<GraduateCardLoading key={`graduate-search-list-loading-${index}`} />
			))}
		</SimpleGrid>
	);
};

export default GraduateSearchListLoading;
