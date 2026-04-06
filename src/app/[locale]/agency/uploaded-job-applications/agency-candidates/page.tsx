'use client';

import React from 'react';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {useUploadedJobAgentCandidates} from '@agency/_lib/hooks/uploaded-job-applications/use-uploaded-job-agent-candidates';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {SharedJobsCardSkeleton} from '@agency/_lib/components/shared-jobs/shared-jobs-card-skeleton';
import {UploadedJobApplicationsSecondaryHeader} from '@agency/_lib/components/applications/uploaded-job-applications-secondary-header';
import {SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {AgencyCandidateTabs} from '@agency/_lib/components/applications/agency-candidate-tabs';
import {AgencyCandidateCard} from '@agency/_lib/components/applications/agency-candidate-card';
import {IUploadedJobAgentCandidatesItem} from '@agency/_lib/models/uploaded-job-applications.interface';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const UploadedJobAgentCandidatesPage = (): React.ReactNode => {
	const t = useTranslations('agency');
	const {
		jobId,
		agencyId,
		title,
		isLoading,
		page,
		totalPages,
		totalDocs,
		jobAgencyCandidateError,
		jobAgencyCandidateList
	} = useUploadedJobAgentCandidates();

	return (
		<>
			<KbBackWithTitle
				title={title}
				withBack
				route={getRouteWithLocale({
					route: AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS.replace('[agencyId]', agencyId)
				})}
			/>
			<KbLink href={AGENCY_ROUTES.AGENCY_JOB_DETAILS({jobId})} underline="always">
				{t('view_job_derails')}
			</KbLink>
			<AgencyCandidateTabs />
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				searchResetConfig={{
					keysToRevalidate: [AGENCY_APIS.GET_AGENCY_CANDIDATES({jobId})]
				}}
				searchCustomConfigs={{customSearchKey: 'term'}}
				error={jobAgencyCandidateError}
				contentLoading={<SharedJobsCardSkeleton />}
				headerSecondaryChildren={
					<UploadedJobApplicationsSecondaryHeader jobPostId={jobId} agencyId={agencyId} />
				}
				withSearch={false}
			>
				<SimpleGrid cols={{base: 1}}>
					{jobAgencyCandidateList?.map((applicant: IUploadedJobAgentCandidatesItem) => (
						<AgencyCandidateCard key={applicant._id} applicant={applicant} />
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>
		</>
	);
};
export default UploadedJobAgentCandidatesPage;
