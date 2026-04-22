import React from 'react';
import DashboardJobRequisitionStats from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-job-requisition-stats';
import DashboardRequestedVacanciesCard from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requested-vacancies-card';
import DashboardRequisitionGlobalStats from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requisition-global-stats';
import DashboardRequisitionTimeStepperList from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requisition-time-stepper-list';
import DashboardRequisitionBreakdownCard from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requisition-breakdown-card';

export const getDashboardJobRequisitionsComponentMap = (): Record<string, React.ReactNode> => ({
	'requisition-stats': <DashboardJobRequisitionStats />,
	'requested-vacancies': <DashboardRequestedVacanciesCard />,
	'requisition-global-stats': <DashboardRequisitionGlobalStats />,
	'requisition-stepper-list': <DashboardRequisitionTimeStepperList />,
	'breakdown-org-structure': <DashboardRequisitionBreakdownCard type="org_structure" />,
	'breakdown-country': <DashboardRequisitionBreakdownCard type="country" />,
	'breakdown-budgeted-salary': <DashboardRequisitionBreakdownCard type="budgeted_salary" />
});
