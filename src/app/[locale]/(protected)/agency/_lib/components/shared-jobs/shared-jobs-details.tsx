import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SimpleGrid} from '@mantine/core';
import {useSharedJobsDetails} from '@agency/_lib/hooks/use-shared-jobs-details';
import {useTranslations} from 'next-intl';
import {getAgencySharedJobsFilterSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {SharedJobsCard} from '@agency/_lib/components/shared-jobs/shared-jobs-card';
import {SharedJobsCardSkeleton} from '@agency/_lib/components/shared-jobs/shared-jobs-card-skeleton';
import {KbButton} from '@bloovo/web-core/ui';
import {IconFileSpreadsheet} from '@tabler/icons-react';
import {useScreen} from '@bloovo/web-core/hooks';

export const SharedJobsDetails = ({agencyId}: {agencyId: string}): React.ReactElement => {
	const t = useTranslations('agency');
	const {isMediumScreen} = useScreen();
	const {sharedJobsData, sharedJobsError, isLoading, downloadBulkCvTemplate, isDownloadingSharedJobsTemplate} =
		useSharedJobsDetails({agencyId});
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
			headerSecondaryChildren={
				<KbButton
					schema={{
						size: 'lg',
						label: t('download_cv_template'),
						rightSection: <IconFileSpreadsheet size={20} stroke={2} />,
						variant: 'light',
						fullWidth: !!isMediumScreen,
						loading: isDownloadingSharedJobsTemplate
					}}
					onClick={downloadBulkCvTemplate}
				/>
			}
		>
			<SimpleGrid cols={{base: 1}}>
				{sharedJobs?.map((sharedJob) => (
					<SharedJobsCard key={sharedJob._id} sharedJob={sharedJob} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
