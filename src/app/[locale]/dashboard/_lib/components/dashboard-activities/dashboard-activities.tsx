'use client';

import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {CardSection, Stack, Flex, ScrollArea} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardActivitiesHeader from './dashboard-activities-header';
import {FormProvider} from 'react-hook-form';
import {useDashboardActivities} from './hooks/use-dashboard-activities';
import DashboardActivitiesItem from './dashboard-activities-item';
import JbPaginationNumbers from '@/core/ui/components/jb-pagination/jb-pagination-numbers';
import DashboardActivitiesLoading from './dashboard-activities-loading';
import JbNoResult from '@/core/ui/components/jb-no-result-found/jb-no-result';

const DashboardActivities = (): React.ReactNode => {
	const t = useTranslations('dashboard');

	const {
		dashboardActivitiesData,
		isLoading,
		currentPage,
		handlePageChange,
		methods
	} = useDashboardActivities();
	const dashboardActivitiesDocList = dashboardActivitiesData?.docs || [];

	return (
		<FormProvider {...methods}>
			<DashboardPrimarySectionCardWrapper
				headerChildren={<DashboardActivitiesHeader t={t} />}
			>
				<CardSection withBorder inheritPadding py="md">
					{isLoading && !dashboardActivitiesDocList.length && (
						<DashboardActivitiesLoading />
					)}
					{!!dashboardActivitiesDocList.length && (
						<ScrollArea h={425} type="auto">
							<Stack gap="sm">
								{dashboardActivitiesDocList.map(
									(activity, index) => (
										<DashboardActivitiesItem
											key={index}
											activity={activity}
										/>
									)
								)}
							</Stack>
						</ScrollArea>
					)}
					{!!dashboardActivitiesData?.pages && (
						<Flex justify="flex-end" mt="md">
							{/* I used JbPaginationNumbers instead of JbPagination here to avoid setting the page query params */}
							<JbPaginationNumbers
								value={currentPage}
								total={dashboardActivitiesData?.pages}
								onChange={handlePageChange}
							/>
						</Flex>
					)}
					{!isLoading && !dashboardActivitiesDocList?.length && (
						<Flex justify="center" align="center" mih={200}>
							<JbNoResult label={t('no_data_available')} />
						</Flex>
					)}
				</CardSection>
			</DashboardPrimarySectionCardWrapper>
		</FormProvider>
	);
};

export default DashboardActivities;
