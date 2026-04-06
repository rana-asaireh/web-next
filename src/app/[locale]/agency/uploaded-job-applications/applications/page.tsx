'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {getAgencySharedJobsFilterSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {SharedJobsCardSkeleton} from '@agency/_lib/components/shared-jobs/shared-jobs-card-skeleton';
import {Grid, SimpleGrid} from '@mantine/core';
import React from 'react';
import {useUploadedJobApplications} from '@agency/_lib/hooks/uploaded-job-applications/use-uploaded-job-applications';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {AgencyItemDetails} from '@agency/_lib/components/agency-item-details';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {UploadedJobApplicationsSecondaryHeader} from '@agency/_lib/components/applications/uploaded-job-applications-secondary-header';
import AgencyApplicationsListItem from '@agency/_lib/components/shared-applications/agency-applications-list-item';
import {AgencyCandidateTabs} from '@agency/_lib/components/applications/agency-candidate-tabs';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const UploadedJobApplicationsPage = (): React.ReactNode => {
	const t = useTranslations('agency');
	const {
		jobId,
		agencyId,
		isLoading,
		page,
		totalPages,
		totalDocs,
		uploadedJobApplications,
		uploadedJobApplicationsError,
		title
	} = useUploadedJobApplications();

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
					keysToRevalidate: [AGENCY_APIS.GET_UPLOADED_JOB_APPLICATIONS({jobId})]
				}}
				searchCustomConfigs={{customSearchKey: 'term'}}
				error={uploadedJobApplicationsError}
				filterSchemaProps={{
					filterSchema: getAgencySharedJobsFilterSchema({
						t
					}),
					apiLink: AGENCY_APIS.GET_UPLOADED_JOB_APPLICATIONS({jobId})
				}}
				contentLoading={<SharedJobsCardSkeleton />}
				headerSecondaryChildren={
					<UploadedJobApplicationsSecondaryHeader jobPostId={jobId} agencyId={agencyId} />
				}
			>
				<Grid>
					<Grid.Col span={{base: 12, md: 3}}>
						<AgencyItemDetails agencyId={agencyId} />
					</Grid.Col>
					<Grid.Col span={{base: 12, md: 9}}>
						<SimpleGrid cols={{base: 1}}>
							{uploadedJobApplications?.map((applicant) => (
								<AgencyApplicationsListItem
									key={applicant._id}
									applicant={applicant}
									fromUploadedJobApplications
								/>
							))}
						</SimpleGrid>
					</Grid.Col>
				</Grid>
			</KbPrimaryListLayout>
		</>
	);
};

export default UploadedJobApplicationsPage;
