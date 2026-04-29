'use client';

import React, {ReactNode} from 'react';
import useGraduateSearchList from '@graduates/_lib/hooks/use-graduate-search-list';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import GraduateSearchListLoading from '@graduates/_lib/components/graduate-search-list/graduate-search-list-loading';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {Stack} from '@mantine/core';
import GraduateCardItem from '@graduates/_lib/components/graduate-search-list/graduate-card-item';

const GraduateSearchPage = (): ReactNode => {
	const {graduateSearchListData, errorGraduateSearchList, isGraduateSearchListLoading} = useGraduateSearchList();
	const {page, totalPages, totalDocs, docs: graduateSearchListDocs = []} = graduateSearchListData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isGraduateSearchListLoading}
			page={page}
			pages={totalPages}
			error={errorGraduateSearchList}
			totalDocs={totalDocs}
			contentLoading={<GraduateSearchListLoading />}
			searchResetConfig={{
				keysToRevalidate: [GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST]
			}}
		>
			<Stack>
				{graduateSearchListDocs?.map((graduateCandidate) => (
					<GraduateCardItem key={graduateCandidate._id} graduateCandidate={graduateCandidate} />
				))}
			</Stack>
		</KbPrimaryListLayout>
	);
};

export default GraduateSearchPage;
