'use client';

import React from 'react';
import JobSeekerProfileLoading from './loading';
import JobseekerProfileWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-wrapper';
import {Center, Group, Stack} from '@mantine/core';
import JbBack from '@core/ui/components/jb-back/jb-back';
import {useTranslations} from 'next-intl';
import {getJobseekerProfileActionsSchema} from '@users/_lib/utils/jobseeker-profile-actions-schema';
import JbListPrimaryCardActionButtons from '@core/ui/components/jb-list-primary-card-action-buttons/jb-list-primary-card-action-buttons';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {useParams} from 'next/navigation';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import JbNoResult from '@/core/ui/components/jb-no-result-found/jb-no-result';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {getRouteFromQueryParamsGlobalState} from '@/core/utils/query-params-global-state';

const Profile: React.FC = () => {
	const t = useTranslations('job_seeker');
	const params = useParams();
	const candidateId = params?.['jobseekerId'] as string;
	const jobseekerProfileActionsSchema = getJobseekerProfileActionsSchema({
		candidateId
	});
	const {data: applicantData, isLoading} = useJbFetch<
		{data: IApplicant} | undefined
	>({
		url: `${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${candidateId}`,
		shouldHitApi: !!candidateId
	});

	const applicantId = applicantData?.data?._id;
	const candidateName = applicantData?.data?.fullName;
	const cachedRouteQueryParams = getRouteFromQueryParamsGlobalState({
		pagePathname: CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST
	});
	const candidateSearchBackRoute = cachedRouteQueryParams
		? CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST
		: CANDIDATE_ROUTES.CANDIDATE_SEARCH;

	return (
		<Stack>
			{isLoading && <JobSeekerProfileLoading />}
			{!isLoading && applicantId && (
				<>
					<Group justify="space-between">
						<JbBack
							title={t('candidate_profile', {candidateName})}
							route={candidateSearchBackRoute}
						/>
						<JbListPrimaryCardActionButtons
							actionsCardSchema={jobseekerProfileActionsSchema}
						/>
					</Group>
					<JobseekerProfileWrapper />
				</>
			)}
			{!applicantId && !isLoading && (
				<Center mih="80vh">
					<JbNoResult label={t('no_result_found')} />
				</Center>
			)}
		</Stack>
	);
};

export default Profile;
