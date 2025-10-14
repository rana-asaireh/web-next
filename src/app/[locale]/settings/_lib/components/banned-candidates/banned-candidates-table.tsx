'use client';

import React from 'react';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {BannedCandidateModal} from '@settings/_lib/components/banned-candidates/banned-candidate-modal';
import {KbTableLoading} from '@bloovo/web-core/ui';
import {useBannedCandidates} from '@settings/_lib/hooks/banned-candidates/use-banned-candidates';
import {BannedCandidatesActionHeader} from '@settings/_lib/components/banned-candidates/banned-candidates-action-header';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {BannedCandidateDeleteModal} from '@settings/_lib/components/banned-candidates/banned-candidate-delete-modal';

export const BannedCandidatesTable = (): React.ReactElement => {
	const {
		bannedCandidatesData,
		isLoading,
		openModal,
		bannedCandidatesTableHead,
		tableBody,
		isModalOpened,
		closeModal,
		initialValues,
		isDeleteBannedCandidatesModalOpen,
		closeDeleteBannedCandidatesModal,
		openDeleteBannedCandidatesModal,
		deleteBannedCandidatesItem,
		isLoadingDeleteBannedCandidates
	} = useBannedCandidates();

	return (
		<>
			<KbPrimaryListLayout
				headerSecondaryChildren={
					<BannedCandidatesActionHeader
						onClickAddButton={openModal}
					/>
				}
				isLoading={isLoading}
				page={bannedCandidatesData?.page}
				pages={bannedCandidatesData?.pages}
				totalDocs={bannedCandidatesData?.totalDocs}
				contentLoading={<KbTableLoading />}
			>
				<KbTable
					tableHead={bannedCandidatesTableHead}
					tableRows={tableBody}
					isLoading={isLoading}
					layout="auto"
				/>
			</KbPrimaryListLayout>
			<BannedCandidateModal
				isModalOpened={isModalOpened}
				closeModal={closeModal}
				initialValues={initialValues}
			/>

			<BannedCandidateDeleteModal
				isDeleteBannedCandidatesModalOpen={
					isDeleteBannedCandidatesModalOpen
				}
				closeDeleteBannedCandidatesModal={
					closeDeleteBannedCandidatesModal
				}
				openDeleteBannedCandidatesModal={
					openDeleteBannedCandidatesModal
				}
				deleteBannedCandidatesItem={deleteBannedCandidatesItem}
				isLoadingDeleteBannedCandidates={
					isLoadingDeleteBannedCandidates
				}
				candidateId={initialValues?._id}
			/>
		</>
	);
};
