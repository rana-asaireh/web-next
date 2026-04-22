import React from 'react';
import {Box, Stack, Divider, Card} from '@mantine/core';
import {IRequisitionCalculationDoc} from '@dashboard/_lib/models/dashboard.interface';
import DashboardRequisitionListItemHeader from './dashboard-requisition-list-item-header';
import DashboardRequisitionApproverStepperList from './dashboard-requisition-approver-stepper-list';
import DashboardRequisitionApproverStats from './dashboard-requisition-approver-stats';

const DashboardRequisitionListItem = ({doc}: {doc: IRequisitionCalculationDoc}): React.ReactNode => (
	<Card p={0}>
		<Stack gap={0}>
			<Box p="md" mih={80}>
				<DashboardRequisitionListItemHeader doc={doc} />
			</Box>
			<Divider />
			<DashboardRequisitionApproverStepperList approvers={doc.approvers} />
			<Divider />
			<Box p="md">
				<DashboardRequisitionApproverStats
					fastestApprover={doc.fastest_approver}
					slowestApprover={doc.slowest_approver}
				/>
			</Box>
		</Stack>
	</Card>
);

export default DashboardRequisitionListItem;
