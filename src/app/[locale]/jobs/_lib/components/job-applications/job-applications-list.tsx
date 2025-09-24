'use client';

import React from 'react';
import {Box, CardSection, Flex, Grid, GridCol, Stack} from '@mantine/core';
import ApplicationMiniInfoCard from '@jobs/_lib/components/job-applications/application-mini-info-card';
import ApplicationCardHeader from '@jobs/_lib/components/job-applications/application-card-header';
import ApplicationSkillsProgress from '@jobs/_lib/components/job-applications/applicant-skills';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import JobsUserInfoCardWrapper from '@jobs/_lib/components/user-info-card/jobs-user-info-card-wrapper';
import {JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {CURSOR_TYPES} from '@bloovo/web-core/constants';
import {
	KbListPrimaryCard,
	KbRing,
	KbNoResultWrapper
} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {KbNumberOfListItems} from '@core-adapter/_lib/components/kb-number-of-list-items/kb-number-of-list-items';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const JobApplicationsList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useKbFetch<IJobApplications>({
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
							{
								_id,
								jobseeker,
								currentStage,
								matchingScore,
								jobPost: jobPostId
							},
							index
						) => {
							return (
								<KbListPrimaryCard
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
											jobPostId={jobPostId}
											isPasswordUpdated={
												jobseeker?.isPasswordUpdated
											}
										/>
									}
								>
									<KbLink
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
													<KbRing
														label={t(
															'ai_matching_percentage'
														)}
														value={matchingScore}
														size={155}
													/>
												</Flex>
											</GridCol>
										</Grid>
									</KbLink>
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
								</KbListPrimaryCard>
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
						<KbNumberOfListItems
							label={t('number_of_candidates')}
							total={data.total}
						/>
						<KbPagination
							page={data.page}
							pages={data.pages}
							queryString={queryString}
						/>
					</Flex>
				</Stack>
			) : (
				<KbNoResultWrapper />
			)}
		</Box>
	);
};

export default JobApplicationsList;
