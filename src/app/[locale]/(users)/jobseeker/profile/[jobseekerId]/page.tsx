'use client';

import React from 'react';
import JobSeekerProfileLoading from './loading';
import JobseekerProfileWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-wrapper';
import {Center, Group, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getJobseekerProfileActionsSchema} from '@users/_lib/utils/jobseeker-profile-actions-schema';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {useParams} from 'next/navigation';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {locales} from '@/i18n/i18n-config';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {KbListPrimaryCardActionButtons, KbNoResult} from '@bloovo/web-core/ui';
import {getRouteFromQueryParamsGlobalState} from '@bloovo/web-core/utils';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

const Profile: React.FC = () => {
	const t = useTranslations('job_seeker');
	const params = useParams();
	const candidateId = params?.['jobseekerId'] as string;
	const jobseekerProfileActionsSchema = getJobseekerProfileActionsSchema({
		candidateId
	});
	const {data: applicantData, isLoading} = useKbFetch<
		{data: IApplicant} | undefined
	>({
		url: `${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${candidateId}`,
		shouldHitApi: !!candidateId
	});

	const applicantId = applicantData?.data?._id;
	const candidateName = applicantData?.data?.fullName;
	const cachedRouteQueryParams = getRouteFromQueryParamsGlobalState({
		pagePathname: CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST,
		locales
	});
	const candidateSearchBackRoute = cachedRouteQueryParams
		? CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST
		: CANDIDATE_ROUTES.CANDIDATE_SEARCH;
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<Stack>
			{isLoading && <JobSeekerProfileLoading />}
			{!isLoading && applicantId && (
				<>
					<Group justify="space-between">
						<KbBack
							title={t('candidate_profile', {candidateName})}
							route={candidateSearchBackRoute}
						/>
						<KbListPrimaryCardActionButtons
							actionsCardSchema={jobseekerProfileActionsSchema}
							isAllowedUserTypeToPerformAction={
								isAllowedUserTypeToPerformAction
							}
						/>
					</Group>
					<JobseekerProfileWrapper />
				</>
			)}
			{!applicantId && !isLoading && (
				<Center mih="80vh">
					<KbNoResult label={t('no_result_found')} />
				</Center>
			)}
		</Stack>
	);
};

export default Profile;
