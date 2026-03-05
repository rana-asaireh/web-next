import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SimpleGrid} from '@mantine/core';
import {useSharedJobsDetails} from '@agency/_lib/hooks/use-shared-jobs-details';
import {useTranslations} from 'next-intl';
import {getAgencySharedJobsFilterSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {SharedJobsCard} from '@agency/_lib/components/shared-jobs/shared-jobs-card';
import {SharedJobsCardSkeleton} from '@agency/_lib/components/shared-jobs/shared-jobs-card-skeleton';

export const SharedJobsDetails = ({agencyId}: {agencyId: string}): React.ReactElement => {
	const t = useTranslations('agency');
	const {sharedJobsData, sharedJobsError, isLoading} = useSharedJobsDetails({agencyId});
	const {docs: sharedJobs, page, pages, totalDocs} = sharedJobsData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			searchResetConfig={{
				keysToRevalidate: [AGENCY_APIS.GET_SHEARED_JOBS({agencyId})]
			}}
			searchCustomConfigs={{customSearchKey: 'term'}}
			error={sharedJobsError}
			filterSchemaProps={{
				filterSchema: getAgencySharedJobsFilterSchema({
					t
				}),
				apiLink: AGENCY_APIS.GET_SHEARED_JOBS({agencyId})
			}}
			contentLoading={<SharedJobsCardSkeleton />}
		>
			<SimpleGrid cols={{base: 1}}>
				{sharedJobs?.map((sharedJob) => <SharedJobsCard key={sharedJob._id} sharedJob={sharedJob} />)}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
