import {IKbTab} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import AgencyApplicationsList from '@agency/_lib/components/shared-applications/agency-applications-list';
import React from 'react';

export const getAgencyTabs = ({t, agencyId}: {t: ITranslateFunction; agencyId: string}): IKbTab[] => {
	return [
		{
			label: t('shared_jobs_details'),
			value: '/shared-jobs'
		},
		{
			label: t('pending_shared_applicants'),
			value: '/shared-applications/applications/pending',
			component: <AgencyApplicationsList agencyId={agencyId} />
		},
		{
			label: t('completed_shared_applicants'),
			value: '/shared-applications/applications/completed'
		},
		{
			label: t('employees'),
			value: '/employees'
		},
		{
			label: t('shared_documents'),
			value: '/shared-documents'
		}
	];
};
