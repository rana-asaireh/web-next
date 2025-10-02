'use client';

import React from 'react';
import {CardSection, Flex, Grid, GridCol, Stack, Box} from '@mantine/core';
import CandidateListCardHeader from '@search/_lib/components/candidates-search-list/candidates-list-card-header';
import CandidateListMiniInfoCard from '@search/_lib/components/candidates-search-list/candidate-list-mini-info-card';
import CandidateListSkills from '@search/_lib/components/candidates-search-list/candidate-list-skills';
import CandidateListUserInfoWrapper from '@search/_lib/components/candidates-search-list/candidate-list-user-info-card/candidate-list-user-info-wrapper';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useTranslations} from 'next-intl';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {CURSOR_TYPES} from '@bloovo/web-core/constants';
import {KbListPrimaryCard, KbNoResultWrapper} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbNumberOfListItems} from '@core-adapter/_lib/components/kb-number-of-list-items/kb-number-of-list-items';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const CandidateSearchListCards = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('search');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useKbFetch<ICandidateSearchList>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}${queryString}`,
		shouldHitApi: !!queryString
	});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const isHasPermission =
		hasPermission({
			requiredPermissions: [USER_PERMISSIONS.CANDIDATE_SEARCH_LIST]
		}) ||
		isAllowedUserTypeToPerformAction({
			userTypes: [USER_TYPE.ADMIN]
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
								<KbListPrimaryCard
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
									<KbLink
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
									</KbLink>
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
							page={data?.page}
							pages={data?.pages}
							queryString={queryString}
						/>
					</Flex>
				</Stack>
			) : (
				<KbNoResultWrapper label={t('no_result_found')} />
			)}
		</Box>
	);
};

export default CandidateSearchListCards;
