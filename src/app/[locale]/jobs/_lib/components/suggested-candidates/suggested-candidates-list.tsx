'use client';

import React from 'react';
import {Box, CardSection, Flex, Grid, GridCol, Stack} from '@mantine/core';
import JbListPrimaryCard from '@core/ui/components/jb-list-primary-card/jb-list-primary-card';
import JbRing from '@/core/ui/components/jb-ring/jb-ring';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';
import SuggestedCandidatesMiniInfoCard from '@jobs/_lib/components/suggested-candidates/suggested-candidates-mini-info-card';
import SuggestedCandidatesCardHeader from '@jobs/_lib/components/suggested-candidates/suggested-candidates-card-header';
import SuggestedCandidatesSkills from '@jobs/_lib/components/suggested-candidates/suggested-candidates-skills';
import {
	ISuggestedCandidate,
	ISuggestedCandidates
} from '@jobs/_lib/models/suggested-candidates';
import SuggestedCandidateInfoCardWrapper from '@jobs/_lib/components/user-info-card/suggested-candidate-info-card-wrapper';
import {useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/constants';
import JbLink from '@core/ui/components/jb-link/jb-link';
import JbNumberOfListItems from '@core/ui/components/jb-number-of-list-items/jb-number-of-list-items';
import JbNoResultWrapper from '@core/ui/components/jb-no-result-found/jb-no-result-wrapper';

const SuggestedCandidatesList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useJbFetch<ISuggestedCandidates>({
		url: JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST + queryString
	});
	const suggestedCandidatesDocs = data?.docs || [];

	return (
		<Box>
			{suggestedCandidatesDocs?.length ? (
				<Stack gap="sm">
					{suggestedCandidatesDocs?.map(
						(candidate: ISuggestedCandidate, index) => {
							const {
								_id,
								jobPost,
								matchingScore,
								jobseeker: {
									skills,
									_id: candidateId,
									cv,
									profileVideo
								}
							} = candidate;

							return (
								<JbListPrimaryCard
									key={`${_id}-${index}`}
									headerChildren={
										<SuggestedCandidatesCardHeader
											candidateId={candidateId}
											jobPost={jobPost}
											cvId={cv}
											videoProfileId={profileVideo}
										/>
									}
								>
									<JbLink
										href={JOBSEEKER_ROUTES.JOBSEEKER_PROFILE.replace(
											'[jobseekerId]',
											candidateId
										)}
									>
										<Grid>
											<GridCol span={{base: 6, md: 8}}>
												<SuggestedCandidateInfoCardWrapper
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
										<SuggestedCandidatesMiniInfoCard
											index={index}
											queryString={queryString}
										/>
									</CardSection>
									{!!skills?.length && (
										<CardSection
											withBorder
											inheritPadding
											py="md"
										>
											<SuggestedCandidatesSkills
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
							total={data?.total || 10}
						/>
						<JbPagination
							page={data?.page || 1}
							pages={data?.pages || 1}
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

export default SuggestedCandidatesList;
