'use client';

import React, {ReactNode} from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SimpleGrid} from '@mantine/core';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchDoc} from '@search/_lib/models/candidates-search-list.interface';
import useCandidatesSearchList from '@search/_lib/hooks/use-candidates-search-list';
import CandidatesCardItem from '@search/_lib/components/candidates-search-list/candidates-card-item';

const CandidateSearchPage = (): ReactNode => {
	const {candidatesSearchListData, errorCandidatesSearchList, isCandidatesSearchListLoading} =
		useCandidatesSearchList();
	const {page, totalPages, totalDocs, docs: candidatesSearchListDocs = []} = candidatesSearchListData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isCandidatesSearchListLoading}
			page={page}
			pages={totalPages}
			error={errorCandidatesSearchList}
			totalDocs={totalDocs}
			searchResetConfig={{
				keysToRevalidate: [CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST]
			}}
		>
			<SimpleGrid cols={1}>
				{candidatesSearchListDocs?.map((candidate) => (
					<CandidatesCardItem key={candidate?._id} candidate={candidate as ICandidateSearchDoc} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default CandidateSearchPage;
