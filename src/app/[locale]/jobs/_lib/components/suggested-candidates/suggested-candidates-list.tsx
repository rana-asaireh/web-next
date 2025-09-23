'use client';

import React from 'react';
import {Box, CardSection, Flex, Grid, GridCol, Stack} from '@mantine/core';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import SuggestedCandidatesMiniInfoCard from '@jobs/_lib/components/suggested-candidates/suggested-candidates-mini-info-card';
import SuggestedCandidatesCardHeader from '@jobs/_lib/components/suggested-candidates/suggested-candidates-card-header';
import SuggestedCandidatesSkills from '@jobs/_lib/components/suggested-candidates/suggested-candidates-skills';
import {
	ISuggestedCandidate,
	ISuggestedCandidates
} from '@jobs/_lib/models/suggested-candidates';
import SuggestedCandidateInfoCardWrapper from '@jobs/_lib/components/user-info-card/suggested-candidate-info-card-wrapper';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {
	KbListPrimaryCard,
	KbRing,
	KbNoResultWrapper
} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbNumberOfListItems} from '@core-adapter/_lib/components/kb-number-of-list-items/kb-number-of-list-items';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const SuggestedCandidatesList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useKbFetch<ISuggestedCandidates>({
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
								<KbListPrimaryCard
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
									<KbLink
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
							total={data?.total || 10}
						/>
						<KbPagination
							page={data?.page || 1}
							pages={data?.pages || 1}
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

export default SuggestedCandidatesList;
