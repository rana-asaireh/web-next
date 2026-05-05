'use client';

import React from 'react';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {BannedCandidateModal} from '@settings/_lib/components/banned-candidates/banned-candidate-modal';
import {KbTableLoading} from '@bloovo/web-core/ui';
import {useBannedCandidates} from '@settings/_lib/hooks/banned-candidates/use-banned-candidates';
import {BannedCandidatesActionHeader} from '@settings/_lib/components/banned-candidates/banned-candidates-action-header';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {BANNED_CANDIDATES_API} from '@settings/_lib/constants/api';

export const BannedCandidatesTable = (): React.ReactElement => {
	const {
		bannedCandidatesData,
		isLoading,
		openModal,
		bannedCandidatesTableHead,
		tableBody,
		isModalOpened,
		closeModal,
		initialValues
	} = useBannedCandidates();

	return (
		<>
			<KbPrimaryListLayout
				headerSecondaryChildren={<BannedCandidatesActionHeader onClickAddButton={openModal} />}
				isLoading={isLoading}
				page={bannedCandidatesData?.page}
				pages={bannedCandidatesData?.pages}
				totalDocs={bannedCandidatesData?.totalDocs}
				contentLoading={<KbTableLoading />}
				searchResetConfig={{
					keysToRevalidate: [BANNED_CANDIDATES_API.GET_BANNED_CANDIDATES_LIST]
				}}
			>
				<KbTable
					tableHead={bannedCandidatesTableHead}
					tableRows={tableBody}
					isLoading={isLoading}
					layout="auto"
				/>
			</KbPrimaryListLayout>
			<BannedCandidateModal isModalOpened={isModalOpened} closeModal={closeModal} initialValues={initialValues} />
		</>
	);
};
