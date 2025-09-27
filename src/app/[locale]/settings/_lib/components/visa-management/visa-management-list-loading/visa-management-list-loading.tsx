'use client';

import {
	Center,
	Flex,
	Grid,
	GridCol,
	Group,
	Skeleton,
	Stack
} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import KbPaginationSkelton from '@/app/[locale]/(theme)/_lib/components/kb-skeltons/kb-pagination-skelton';

const VisaManagementListLoading = (): React.ReactNode => {
	const skeletonCards = Array.from({length: 6}, (_, index) => (
		<GridCol key={index} span={{base: 12, lg: 6}}>
			<KbListPrimaryCard>
				<Flex
					direction={{base: 'column', md: 'row'}}
					gap="sm"
					justify="space-between"
				>
					<Center
						w={{base: 60, md: 115}}
						h={{base: 60, md: 125}}
						bg="gray.0"
					>
						<Skeleton height={48} width={48} radius="sm" />
					</Center>

					<Flex
						direction="column"
						justify="space-between"
						style={{flex: 1}}
					>
						<Stack gap="xs">
							<Group gap="xs">
								<Skeleton height={16} width={80} />
								<Skeleton height={16} width={120} />
							</Group>

							<Group gap="xs">
								<Skeleton height={16} width={70} />
								<Skeleton height={16} width={100} />
							</Group>

							<Group gap="xs">
								<Skeleton height={16} width={65} />
								<Skeleton height={16} width={100} />
							</Group>
						</Stack>

						<Flex gap="xs" justify="flex-start" mt="sm">
							<Skeleton height={32} width={32} radius="sm" />
							<Skeleton height={32} width={32} radius="sm" />
							<Skeleton height={32} width={32} radius="sm" />
						</Flex>
					</Flex>
				</Flex>
			</KbListPrimaryCard>
		</GridCol>
	));

	return (
		<Stack gap="sm">
			<Grid>{skeletonCards}</Grid>
			<KbPaginationSkelton />
		</Stack>
	);
};

export default VisaManagementListLoading;
