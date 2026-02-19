'use client';

import React, {ReactNode} from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import GraduateCard from '@graduates/_lib/components/graduate-search-list/graduate-card';
import GraduateSearchListLoading from '@graduates/_lib/components/graduate-search-list/graduate-search-list-loading';
import useGraduateSearchList from '@graduates/_lib/hooks/use-graduate-search-list';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';

const GraduateSearchList = (): ReactNode => {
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
			<SimpleGrid cols={1}>
				{graduateSearchListDocs?.map((candidateData) => (
					<GraduateCard key={candidateData._id} candidate={candidateData} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default GraduateSearchList;
