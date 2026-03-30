'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import useAgencyApplicationsList from '@agency/_lib/hooks/shared-applications/use-agency-applications-list';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {IAgencyApplicationsListItemsProps, IApplicant} from '@agency/_lib/models/shared-applications.interface';
import {getAgencySharedApplicationsFilterSchema} from '@agency/_lib/utils/shared-applications.schema';
import AgencyApplicationsListItem from './agency-applications-list-item';
import AgencyApplicationsListLoading from './agency-applications-list-loading';
import {SHARED_APPLICANTS_STATUS} from '@agency/_lib/constants/constant';

const AgencyApplicationsListItems = ({agencyId}: IAgencyApplicationsListItemsProps): React.ReactNode => {
	const t = useTranslations('agency');
	const {applicationList, isLoading, page, totalPages} = useAgencyApplicationsList({
		agencyId
	});
	const filterSchema = getAgencySharedApplicationsFilterSchema({t});

	return (
		<KbPrimaryListLayout
			filterSchemaProps={{
				filterSchema,
				apiLink: AGENCY_APIS.GET_SHARED_APPLICATIONS({
					agencyId,
					checklist_status: SHARED_APPLICANTS_STATUS.PENDING
				})
			}}
			page={page}
			pages={totalPages}
			isLoading={isLoading}
			totalDocs={applicationList?.docs?.length}
			contentLoading={<AgencyApplicationsListLoading />}
			searchResetConfig={{
				keysToRevalidate: [
					AGENCY_APIS.GET_SHARED_APPLICATIONS({agencyId, checklist_status: SHARED_APPLICANTS_STATUS.PENDING})
				]
			}}
		>
			<Stack gap="sm" mt="md">
				{applicationList?.docs?.map((applicant: IApplicant) => {
					return <AgencyApplicationsListItem key={applicant._id} applicant={applicant} />;
				})}
			</Stack>
		</KbPrimaryListLayout>
	);
};

export default AgencyApplicationsListItems;
