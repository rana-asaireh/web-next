import React, {ReactNode} from 'react';
import {Box, Flex, Grid, Group, SimpleGrid, Skeleton, Stack} from '@mantine/core';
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
			<Grid mt="md">
				<Grid.Col span={{base: 12, lg: 5}}>
					<Flex align="flex-start" gap="md" wrap={{base: 'wrap', lg: 'nowrap'}}>
						<Skeleton height={232} width={216} radius="md" />
						<Stack gap="sm" style={{flex: 1}}>
							<Stack gap="xs">
								<Skeleton height={24} width="65%" radius="xl" />
								<Skeleton height={16} width="40%" radius="xl" />
							</Stack>
							<Stack gap="xs">
								{Array.from({length: 3}).map((_, index) => (
									<Skeleton
										key={`candidate-info-line-${index}`}
										height={16}
										width={`${90 - index * 10}%`}
										radius="xl"
									/>
								))}
							</Stack>
							<Group gap="sm" wrap="wrap">
								<Skeleton height={32} width={180} radius="xl" />
							</Group>
							<Group gap="sm" wrap="wrap">
								<Skeleton height={30} width={150} radius="xl" />
								<Skeleton height={30} width={170} radius="xl" />
							</Group>
						</Stack>
					</Flex>
				</Grid.Col>

				<Grid.Col span={{base: 12, lg: 4}}>
					<Group align="stretch" gap="lg" h="100%">
						<Box visibleFrom="lg" w={1.3} h="100%" bg="primary.2" opacity={0.4} bdrs="xl" />
						<Stack flex={1} gap="sm">
							{Array.from({length: 2}).map((_, index) => (
								<Stack
									key={`candidate-gradient-card-${index}`}
									gap="xs"
									p="md"
									bg="primary.1"
									bdrs="lg"
								>
									<Skeleton height={14} width="40%" radius="xl" />
									<Skeleton height={20} width="60%" radius="xl" />
								</Stack>
							))}
						</Stack>
						<Box visibleFrom="lg" w={1.3} h="100%" bg="primary.2" opacity={0.4} bdrs="xl" />
					</Group>
				</Grid.Col>

				<Grid.Col span={{base: 12, lg: 3}}>
					<Stack gap="sm" h="100%">
						<Skeleton height={18} width="35%" radius="xl" />
						{Array.from({length: 3}).map((_, index) => (
							<Stack key={`candidate-skill-${index}`} gap={6}>
								<Skeleton height={12} width={`${70 - index * 5}%`} radius="xl" />
								<Skeleton height={8} width="100%" radius="xl" />
							</Stack>
						))}
						<Group justify="flex-end">
							<Skeleton height={32} width={130} radius="xl" />
						</Group>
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
