'use client';

import React from 'react';
import {applicationMiniInfoCards} from '@jobs/_lib/utils/application-card';
import {SimpleGrid} from '@mantine/core';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {IJobseeker} from '@users/_lib/models/user.interface';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {KbListPrimaryMiniInfoCardsWrapper} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import Link from 'next/link';

const ApplicationMiniInfoCard = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useKbFetch<IJobApplications>({
		url: JOBS_API_LINKS.JOB_APPLICATIONS_LIST + queryString
	});
	const {jobseeker} = data?.docs?.[index] || {};

	const nationality = (jobseeker as IJobseeker)?.nationality;
	const yearsOfExperience = (jobseeker as IJobseeker)?.yearsOfExperience;
	const highestEducation = (jobseeker as IJobseeker)?.highestEducation;
	const expectedMonthSalary = (jobseeker as IJobseeker)?.expectedMonthSalary;

	const JobSubmissionSchema = applicationMiniInfoCards({
		t,
		nationality: nationality?.translations || nationality?.name,
		yearsOfExperience,
		highestEducation:
			highestEducation?.translations || highestEducation?.name,
		expectedMonthSalary
	});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<SimpleGrid cols={{base: 2, lg: 2, xl: 4}} spacing="sm">
			<KbListPrimaryMiniInfoCardsWrapper
				t={t}
				miniInfoCards={JobSubmissionSchema}
				hasPermission={hasPermission}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				component={Link}
			/>
		</SimpleGrid>
	);
};

export default ApplicationMiniInfoCard;
