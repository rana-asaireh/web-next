'use client';

import React from 'react';
import {Group, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useGraduateBulkSelection} from '@graduates/_lib/hooks/use-graduate-bulk-selection';
import BulkLinkCandidateSearch from '@graduates/_lib/components/graduate-search-list/action-graduate-search-list/bulk-link-candidate-search';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getGraduateBulkSelectionSchema} from '@graduates/_lib/utils/graduate-search-schema';

const GraduateBulkSelectionHeader = ({pageIds, totalDocs}: {pageIds: string[]; totalDocs: number}): React.ReactNode => {
	const t = useTranslations('core');
	const tg = useTranslations('graduates_search');
	const {selectedIds, isSelectAllPages} = useGraduateBulkSelection({pageIds});
	const hasSelection = selectedIds.length > 0 || isSelectAllPages;
	const selectedCount = isSelectAllPages ? totalDocs : selectedIds.length;
	const {selectFirstPage: selectCurrentPageSchema, selectAllPages: selectAllPagesSchema} =
		getGraduateBulkSelectionSchema({t});

	return (
		<Group justify="space-between" align="center" w="100%">
			<Group gap="lg">
				{!!pageIds.length && <KbInputsRenderer inputSchema={selectCurrentPageSchema} />}
				{totalDocs > pageIds.length && <KbInputsRenderer inputSchema={selectAllPagesSchema} />}
				{hasSelection && (
					<Text size="sm" fw={500}>
						{tg('selected_candidates_count', {count: selectedCount})}
					</Text>
				)}
			</Group>

			{hasSelection && <BulkLinkCandidateSearch />}
		</Group>
	);
};

export default GraduateBulkSelectionHeader;
