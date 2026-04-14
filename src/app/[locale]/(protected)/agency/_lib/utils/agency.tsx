import {IKbTab} from '@bloovo/web-core/ui';
import {SharedDocumentsList} from '@agency/_lib/components/shared-documents/shared-documents-list';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SharedJobsDetails} from '@agency/_lib/components/shared-jobs/shared-jobs-details';

export const getActiveTab = ({tabs, pathname}: {tabs: IKbTab[]; pathname: string}): string => {
	return tabs.find((tab) => pathname.includes(tab.value))?.value || tabs[0]?.value;
};
export const getAgencyTabs = ({t, agencyId}: {t: ITranslateFunction; agencyId: string}): IKbTab[] => {
	return [
		{
			label: t('shared_jobs_details'),
			value: 'shared-jobs',
			component: <SharedJobsDetails agencyId={agencyId} />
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
			value: '/employees'
		},
		{
			label: t('shared_documents'),
			value: '/shared-documents',
			component: <SharedDocumentsList agencyId={agencyId} />
		}
	];
};
