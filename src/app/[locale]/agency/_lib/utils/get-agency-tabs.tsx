import {IKbTab} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SharedJobsDetails} from '@agency/_lib/components/shared-jobs/shared-jobs-details';

export const getAgencyTabs = ({t, agencyId}: {t: ITranslateFunction; agencyId: string}): IKbTab[] => {
	return [
		{
			label: t('shared_jobs_details'),
			value: '/shared-jobs',
			component: <SharedJobsDetails agencyId={agencyId} />
		},
		{
			label: t('pending_shared_applicants'),
			value: '/shared-applications/applications/pending'
			// component: <>pending_applications_details</>
		},
		{
			label: t('completed_shared_applicants'),
			value: '/shared-applications/applications/completed'
			// component: <>completed_applications_details</>
		},
		{
			label: t('employees'),
			value: '/employees'
			// component: <>employees_details</>
		},
		{
			label: t('shared_documents'),
			value: '/shared-documents'
			// component: <>shared_documents_details</>
		}
	];
};
