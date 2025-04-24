'use client';

import React from 'react';
import {CardSection, Flex, Grid, GridCol, Stack, Box} from '@mantine/core';
import JbListPrimaryCard from '@core/ui/components/jb-list-primary-card/jb-list-primary-card';
import CandidateListCardHeader from '@search/_lib/components/candidates-search-list/candidates-list-card-header';
import CandidateListMiniInfoCard from '@search/_lib/components/candidates-search-list/candidate-list-mini-info-card';
import CandidateListSkills from '@search/_lib/components/candidates-search-list/candidate-list-skills';
import CandidateListUserInfoWrapper from '@search/_lib/components/candidates-search-list/candidate-list-user-info-card/candidate-list-user-info-wrapper';
import {convertSearchParamsToQueryString} from '@core/utils/general';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import JbPagination from '@core/ui/components/jb-pagination/jb-pagination';
import JbLink from '@core/ui/components/jb-link/jb-link';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/constants';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {useTranslations} from 'next-intl';
import JbNumberOfListItems from '@core/ui/components/jb-number-of-list-items/jb-number-of-list-items';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {CURSOR_TYPES, USER_TYPE} from '@/core/constants/general';

const CandidateSearchListCards = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('search');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useJbFetch<ICandidateSearchList>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}${queryString}`,
		shouldHitApi: !!queryString
	});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const isHasPermission =
		hasPermission({
			requiredPermissions: [USER_PERMISSIONS.SEARCH_CANDIDATES]
		}) ||
		isAllowedUserTypeToPerformAction({
			userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
		});

	return (
		<Box>
			{data?.docs?.length ? (
				<Stack gap="sm">
					{data?.docs?.map(
						(
							{_id, cv, lastLoginDate = '', profileVideo},
							index: number
						) => {
							const candidateProfileLink = isHasPermission
								? JOBSEEKER_ROUTES.JOBSEEKER_PROFILE.replace(
									'[jobseekerId]',
									_id
								)
								: '#';

							return (
								<JbListPrimaryCard
									headerChildren={
										<CandidateListCardHeader
											candidateId={_id}
											lastLoginDate={lastLoginDate}
											cvId={cv}
											videoProfileId={profileVideo}
										/>
									}
									key={_id}
								>
									<JbLink
										key={_id}
										href={candidateProfileLink}
										cursor={
											isHasPermission
												? CURSOR_TYPES.POINTER
												: CURSOR_TYPES.NOT_ALLOWED
										}
									>
										<Grid>
											<GridCol span={{lg: 8, xl: 7}}>
												<CandidateListUserInfoWrapper
													queryString={queryString}
													index={index}
												/>
											</GridCol>
											<GridCol span={{lg: 4, xl: 5}}>
												<CandidateListSkills
													queryString={queryString}
													index={index}
												/>
											</GridCol>
										</Grid>
										<CardSection
											withBorder
											inheritPadding
											py="md"
											mt={{base: 'lg'}}
										>
											<CandidateListMiniInfoCard
												queryString={queryString}
												index={index}
											/>
										</CardSection>
									</JbLink>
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
							page={data?.page}
							pages={data?.pages}
							queryString={queryString}
						/>
					</Flex>
				</Stack>
			) : (
				<JbNoResultWrapper label={t('no_result_found')} />
			)}
		</Box>
	);
};

export default CandidateSearchListCards;
