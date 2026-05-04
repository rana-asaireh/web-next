'use client';

import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {Stack, Flex, ScrollArea, Text, Box, Card} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {useDashboardActivities} from '@dashboard/_lib/hooks/dashboard-activities/use-dashboard-activities';
import DashboardActivitiesItem from './dashboard-activities-item';
import DashboardActivitiesLoading from './dashboard-activities-loading';
import {KbPaginationNumbers, KbNoResult, KbInputsRenderer} from '@bloovo/web-core/ui';
import {getDashboardSegmentedActivitiesSchema} from '@dashboard/_lib/utils/dashboard-activities-schema';

const DashboardActivities = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {dashboardActivitiesData, isLoading, currentPage, handlePageChange, methods} = useDashboardActivities();
	const dashboardActivitiesDocList = dashboardActivitiesData?.docs || [];
	const dashboardSegmentedActivitiesSchema = getDashboardSegmentedActivitiesSchema({t});

	return (
		<FormProvider {...methods}>
			<DashboardPrimarySectionCardWrapper
				headerChildren={
					<Flex justify="space-between" align="center" w="100%">
						<Text fw="bold" c="dark.9">
							{t('activities')}
						</Text>
						<Box>
							<Flex
								align={{md: 'center'}}
								justify="space-between"
								w="100%"
								direction={{base: 'column', md: 'row'}}
								gap="sm"
							>
								<KbInputsRenderer inputSchema={dashboardSegmentedActivitiesSchema} />
							</Flex>
						</Box>
					</Flex>
				}
			>
				<Card.Section withBorder inheritPadding py="md">
					{isLoading && !dashboardActivitiesDocList.length && <DashboardActivitiesLoading />}
					{!!dashboardActivitiesDocList.length && (
						<ScrollArea h={425} type="auto" offsetScrollbars scrollbarSize={6}>
							<Stack gap="sm">
								{dashboardActivitiesDocList.map((activity, index) => (
									<DashboardActivitiesItem key={index} activity={activity} />
								))}
							</Stack>
						</ScrollArea>
					)}
					{!!dashboardActivitiesData?.pages && (
						<Flex justify="flex-end" mt="md">
							{/* I used KbPaginationNumbers instead of KbPagination here to avoid setting the page query params */}
							<KbPaginationNumbers
								value={currentPage}
								total={dashboardActivitiesData?.pages}
								onChange={handlePageChange}
							/>
						</Flex>
					)}
					{!isLoading && !dashboardActivitiesDocList?.length && (
						<Flex justify="center" align="center" mih={200}>
							<KbNoResult label={t('no_data_available')} />
						</Flex>
					)}
				</Card.Section>
			</DashboardPrimarySectionCardWrapper>
		</FormProvider>
	);
};

export default DashboardActivities;
