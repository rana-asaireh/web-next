import {IKbTab} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import AgencyEmployeeList from '@agency/_lib/components/agency-employees/agency-employee-list';
import React from 'react';

export const getAgencyTabs = ({t, agencyId}: {t: ITranslateFunction; agencyId: string}): IKbTab[] => {
	return [
		{
			label: t('shared_jobs_details'),
			value: '/shared-jobs'
		},
		{
			label: t('pending_shared_applicants'),
			value: '/shared-applications/applications/pending'
		},
		{
			label: t('completed_shared_applicants'),
			value: '/shared-applications/applications/completed'
		},
		{
			label: t('employees'),
			value: '/employees',
			component: <AgencyEmployeeList agencyId={agencyId} />
		},
		{
			label: t('shared_documents'),
			value: '/shared-documents'
		}
	];
};
