'use client';

import React from 'react';
import {ScrollArea, Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useDashboardJobRequisitionsCalculation} from '@dashboard/_lib/hooks/use-dashboard-job-requisitions-calculation';
import DashboardRequisitionListItem from './dashboard-requisition-list-item';
import {ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {IRequisitionCalculationDoc} from '@dashboard/_lib/models/dashboard.interface';
import DashboardRequisitionListItemSkeleton from './dashboard-requisition-list-item-skeleton';

const DashboardRequisitionTimeStepperList = (): React.ReactNode => {
	const {calculationData, isLoading} = useDashboardJobRequisitionsCalculation();
	const {docs = [], page = 1, totalPages = 0, totalDocs = 0} = calculationData?.data ?? {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={null}
			page={page}
			pages={totalPages}
			isLoading={isLoading}
			totalDocs={totalDocs}
			numberOfCards={5}
			withSearch={false}
			disableMinHeight
			searchResetConfig={{
				canReset: true,
				redirectionPath: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS
			}}
			contentLoading={<DashboardRequisitionListItemSkeleton />}
		>
			<ScrollArea h={500} offsetScrollbars scrollbarSize={6}>
				<Stack gap="sm">
					{(docs as IRequisitionCalculationDoc[]).map((doc: IRequisitionCalculationDoc) => (
						<DashboardRequisitionListItem key={doc._id} doc={doc} />
					))}
				</Stack>
			</ScrollArea>
		</KbPrimaryListLayout>
	);
};

export default DashboardRequisitionTimeStepperList;
