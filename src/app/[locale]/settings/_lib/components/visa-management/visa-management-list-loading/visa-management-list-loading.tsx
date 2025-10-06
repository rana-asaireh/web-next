'use client';

import {SimpleGrid, Flex, Group, Skeleton, Stack} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import KbPaginationSkelton from '@/app/[locale]/(theme)/_lib/components/kb-skeltons/kb-pagination-skelton';
import {
	HEADER_HEIGHT,
	MAIN_CONTENT_PADDING
} from '@theme/_lib/constants/theme.constant';

const VisaManagementListLoading = (): React.ReactNode => {
	const skeletonCards = (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{[...Array(10)].map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Flex
						direction={{base: 'column', md: 'row'}}
						gap="sm"
						justify="space-between"
					>
						<Skeleton
							w={{base: 60, md: 115}}
							h={{base: 60, md: 125}}
							radius="md"
						/>

						<Flex
							direction="column"
							justify="space-between"
							flex={1}
						>
							<Flex direction="column" gap="sm">
								<Skeleton
									h={16}
									w={{base: '60%', md: '35%'}}
									radius="sm"
								/>
								<Skeleton
									h={14}
									w={{base: '80%', md: '55%'}}
									radius="sm"
								/>
								<Skeleton
									h={14}
									w={{base: '70%', md: '45%'}}
									radius="sm"
								/>
								<Skeleton
									h={14}
									w={{base: '50%', md: '35%'}}
									radius="sm"
								/>
							</Flex>

							<Group mt="sm" gap="sm" wrap="nowrap">
								<Skeleton h={35} w={35} radius="sm" />
								<Skeleton h={35} w={35} radius="sm" />
								<Skeleton h={35} w={35} radius="sm" />
							</Group>
						</Flex>
					</Flex>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);

	return (
		<Stack
			mih={`calc(100vh - (${HEADER_HEIGHT}px + (2 *  ${MAIN_CONTENT_PADDING}px) ))`}
		>
			{skeletonCards}
			<KbPaginationSkelton />
		</Stack>
	);
};

export default VisaManagementListLoading;
