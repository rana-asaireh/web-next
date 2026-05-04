'use client';

import React from 'react';
import {Group, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useGraduateBulkSelection} from '@graduates/_lib/hooks/use-graduate-bulk-selection';
import BulkLinkCandidateModal from '@graduates/_lib/components/graduate-search-list/bulk-link-candidate-modal';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getGraduateBulkSelectionSchema} from '@graduates/_lib/utils/graduate-search-schema';

const GraduateBulkSelectionHeader = ({
	pageIds,
	totalEligibleDocs,
	totalPages = 1
}: {
	pageIds: string[];
	totalEligibleDocs: number;
	totalPages?: number;
}): React.ReactNode => {
	const t = useTranslations('core');
	const tGraduates = useTranslations('graduates_search');
	const {selectedIds, isSelectAllPages, handleInputChange} = useGraduateBulkSelection({pageIds});
	const hasSelection = selectedIds.length > 0 || isSelectAllPages;
	const selectedCount = isSelectAllPages ? totalEligibleDocs : selectedIds.length;
	const {selectFirstPage: selectCurrentPageSchema, selectAllPages: selectAllPagesSchema} =
		getGraduateBulkSelectionSchema({t});

	return (
		<Group justify="space-between" align="center" w="100%">
			<Group gap="lg">
				{!!pageIds.length && (
					<KbInputsRenderer inputSchema={selectCurrentPageSchema} onInputChange={handleInputChange} />
				)}
				{totalPages > 1 && (
					<KbInputsRenderer inputSchema={selectAllPagesSchema} onInputChange={handleInputChange} />
				)}
				{hasSelection && (
					<Text size="sm" fw={500}>
						{tGraduates('selected_candidates_count', {count: selectedCount})}
					</Text>
				)}
			</Group>

			{hasSelection && <BulkLinkCandidateModal />}
		</Group>
	);
};

export default GraduateBulkSelectionHeader;
