'use client';

import React from 'react';
import {Box, CardSection, Flex, Grid, GridCol, Stack} from '@mantine/core';
import JbListPrimaryCard from '@core/ui/components/jb-list-primary-card/jb-list-primary-card';
import ApplicationMiniInfoCard from '@jobs/_lib/components/job-applications/application-mini-info-card';
import ApplicationCardHeader from '@jobs/_lib/components/job-applications/application-card-header';
import ApplicationSkillsProgress from '@jobs/_lib/components/job-applications/applicant-skills';
import JbRing from '@/core/ui/components/jb-ring/jb-ring';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';
import JobsUserInfoCardWrapper from '@jobs/_lib/components/user-info-card/jobs-user-info-card-wrapper';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import JbNumberOfListItems from '@core/ui/components/jb-number-of-list-items/jb-number-of-list-items';
import {CURSOR_TYPES, USER_TYPE} from '@core/constants/general';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

const JobApplicationsList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useJbFetch<IJobApplications>({
		url: JOBS_API_LINKS.JOB_APPLICATIONS_LIST + queryString,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const isAllowed = isAllowedUserTypeToPerformAction({
		userTypes: [USER_TYPE.ADMIN]
	});

	const hiringProcessLink = ({_id}: {_id: string}) =>
		!isAllowed ? JOBS_ROUTES.APPLICATION_HIRING_PROCESS(_id) : '#';
	const cursorType = !isAllowed
		? CURSOR_TYPES.POINTER
		: CURSOR_TYPES.NOT_ALLOWED;

	return (
		<Box>
			{data?.docs?.length ? (
				<Stack gap="sm">
					{data?.docs?.map(
						(
							{_id, jobseeker, currentStage, matchingScore},
							index
						) => {
							return (
								<JbListPrimaryCard
									key={_id}
									headerChildren={
										<ApplicationCardHeader
											candidateId={jobseeker?._id}
											cvId={jobseeker?.cv}
											videoProfileId={
												jobseeker?.profileVideo
											}
											applicationId={_id}
											currentStage={currentStage}
											deletedJobseeker={
												jobseeker?.deleted
											}
										/>
									}
								>
									<JbLink
										key={_id}
										href={hiringProcessLink({_id})}
										cursor={cursorType}
									>
										<Grid>
											<GridCol span={{base: 6, md: 8}}>
												<JobsUserInfoCardWrapper
													index={index}
													queryString={queryString}
												/>
											</GridCol>
											<GridCol span={{base: 6, md: 4}}>
												<Flex
													justify="flex-end"
													gap="sm"
													my="sm"
												>
													<JbRing
														label={t(
															'ai_matching_percentage'
														)}
														value={matchingScore}
														size={155}
													/>
												</Flex>
											</GridCol>
										</Grid>
									</JbLink>
									<CardSection
										withBorder
										inheritPadding
										py="md"
									>
										<ApplicationMiniInfoCard
											index={index}
											queryString={queryString}
										/>
									</CardSection>
									{!!jobseeker?.skills?.length && (
										<CardSection
											withBorder
											inheritPadding
											py="md"
										>
											<ApplicationSkillsProgress
												index={index}
												queryString={queryString}
											/>
										</CardSection>
									)}
								</JbListPrimaryCard>
							);
						}
					)}
					<Flex
						justify="space-between"
						mt="lg"
						wrap="wrap"
						align="center"
						gap="sm"
					>
						<JbNumberOfListItems
							label={t('number_of_candidates')}
							total={data.total}
						/>
						<JbPagination
							page={data.page}
							pages={data.pages}
							queryString={queryString}
						/>
					</Flex>
				</Stack>
			) : (
				<JbNoResultWrapper />
			)}
		</Box>
	);
};

export default JobApplicationsList;
