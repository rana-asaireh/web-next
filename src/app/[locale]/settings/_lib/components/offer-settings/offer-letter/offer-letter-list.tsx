'use client';

import {useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {OfferLetterHeaderActions} from '@settings/_lib/components/offer-settings/offer-letter/offer-letter-header-actions';
import {useOfferLetter} from '@settings/_lib/hooks/offer-letter/use-offer-letter';
import PreviewContentModal from '@settings/_lib/components/offer-settings/preview-content-modal';
import {OfferCard} from '@settings/_lib/components/offer-settings/offer-card/offer-card';
import {OfferCardLoading} from '@settings/_lib/components/offer-settings/offer-card/offer-card-loading/offer-card-loading';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';

export const OfferLetterList = (): React.ReactElement => {
	const t = useTranslations('offer_letter');
	const {
		isLoading,
		onClickDeleteButton,
		onClickEditButton,
		offerLetterRequiredPermissions,
		offersData,
		onClickCreateButton,
		onClickPreviewButton,
		closePreviewModalContent,
		isPreviewModalContentOpened,
		selectedPreviewDoc,
		offerDataError
	} = useOfferLetter();

	const {docs: documents, totalDocs, page, totalPages} = offersData || {};

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				headerSecondaryChildren={<OfferLetterHeaderActions onClickCreateButton={onClickCreateButton} />}
				searchResetConfig={{
					keepQueryParams: ['status', 'name'],
					keysToRevalidate: [OFFER_API_LINKS.OFFER_LETTERS_LIST]
				}}
				searchCustomConfigs={{customSearchKey: 'name'}}
				contentLoading={<OfferCardLoading />}
				error={offerDataError}
			>
				<SimpleGrid cols={{xs: 1, sm: 2, md: 2, lg: 3}} spacing="sm">
					{documents?.map((doc) => (
						<OfferCard
							key={doc._id}
							item={{
								...doc,
								canDeleted: !doc?.deleted,
								canRestore: doc?.deleted,
								canPreview: true,
								canEdit: !doc?.deleted
							}}
							requiredPermissions={offerLetterRequiredPermissions}
							t={t}
							onClickDeleteButton={() =>
								onClickDeleteButton({
									docId: doc._id,
									docName: doc.name,
									deleted: !!doc.deleted
								})
							}
							onClickEditButton={() => onClickEditButton({docId: doc._id})}
							onClickPreviewButton={() => onClickPreviewButton({doc})}
						/>
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>
			<PreviewContentModal
				previewTitle={t('preview')}
				previewContent={selectedPreviewDoc?.content}
				isPreviewModalContentOpened={isPreviewModalContentOpened}
				closePreviewModalContent={closePreviewModalContent}
				previewDocName={selectedPreviewDoc?.name}
			/>
		</>
	);
};
