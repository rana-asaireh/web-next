'use client';

import {ReactNode} from 'react';
import useGraduateSearchList from '@graduates/_lib/hooks/use-graduate-search-list';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import GraduateSearchListLoading from '@graduates/_lib/components/graduate-search-list/graduate-search-list-loading';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {Stack, Box} from '@mantine/core';
import GraduateCardItem from '@graduates/_lib/components/graduate-search-list/graduate-card-item';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {getGraduateSearchListPrimaryFilterSchema} from '@graduates/_lib/utils/graduate-search-schema';
import {hasSuperAdminPermission} from '@users/_lib/utils/user-permissions';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import CandidatesSearchListFormWrapper from '@search/_lib/components/candidates-search-list-form-wrapper/candidates-search-list-form-wrapper';
import GraduateBulkSelectionHeader from '@graduates/_lib/components/graduate-search-list/graduate-bulk-selection-header';

const GraduateSearchPage = (): ReactNode => {
	const t = useTranslations('graduates_search');
	const {userFullData} = useCurrentUserContext();
	const {settings} = useWebsiteSettings();
	const {graduateSearchListData, errorGraduateSearchList, isGraduateSearchListLoading, totalEligibleDocs} =
		useGraduateSearchList();
	const isAdmin = hasSuperAdminPermission({userPermissions: userFullData!.permissions});
	const {page, totalPages, totalDocs, docs: graduateSearchListDocs = []} = graduateSearchListData || {};
	const unlinkedCandidatesIds =
		graduateSearchListDocs?.filter((candidate) => !candidate.linked_company).map(({_id}) => _id) || [];

	return (
		<CandidatesSearchListFormWrapper>
			<KbPrimaryListLayout
				isLoading={isGraduateSearchListLoading}
				page={page}
				pages={totalPages}
				error={errorGraduateSearchList}
				totalDocs={totalDocs}
				contentLoading={<GraduateSearchListLoading />}
				additionalParams={{
					type: ['CourseApplication'],
					is_graduate: ['true']
				}}
				searchResetConfig={{
					keysToRevalidate: [GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST]
				}}
				filterSchemaProps={{
					apiLink: GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST,
					filterSchema: getGraduateSearchListPrimaryFilterSchema({t, isAdmin, settings: settings!})
				}}
			>
				<Stack>
					{isAdmin && !!unlinkedCandidatesIds.length && (
						<Box mb="sm">
							<GraduateBulkSelectionHeader
								pageIds={unlinkedCandidatesIds}
								totalEligibleDocs={totalEligibleDocs}
								totalPages={totalPages || 1}
							/>
						</Box>
					)}
					{graduateSearchListDocs?.map((graduateCandidate) => (
						<GraduateCardItem key={graduateCandidate._id} graduateCandidate={graduateCandidate} />
					))}
				</Stack>
			</KbPrimaryListLayout>
		</CandidatesSearchListFormWrapper>
	);
};

export default GraduateSearchPage;
