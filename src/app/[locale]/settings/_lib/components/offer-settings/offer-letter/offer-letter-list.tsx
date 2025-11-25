'use client';

import {useLocale, useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import React from 'react';
import {formatDate} from '@bloovo/web-core/utils';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {KbListSecondaryVerticalCard} from '@core-adapter/_lib/components/kb-list-secondary-virtecal-card/kb-list-secondary-vertical-card';
import {KbListSecondaryVerticalCardLoading} from '@bloovo/web-core/ui';
import {OfferLetterHeaderActions} from '@settings/_lib/components/offer-settings/offer-letter/offer-letter-header-actions';
import {useOfferLetter} from '@settings/_lib/hooks/offer-letter/use-offer-letter';
import PreviewContentModal from '@settings/_lib/components/offer-settings/preview-content-modal';

export const OfferLetterList = (): React.ReactElement => {
	const t = useTranslations('offer_letter');
	const {
		isLoading,
		onClickDeleteButton,
		onClickEditButton,
		offerLetterRequiredPermissions,
		offersData,
		handleCreateDoc,
		onClickPreviewButton,
		closePreviewModalContent,
		isPreviewModalContentOpened,
		selectedPreviewDoc,
		offerDataError
	} = useOfferLetter();

	const locale = useLocale();
	const {docs: documents, totalDocs, page, totalPages} = offersData || {};

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				headerSecondaryChildren={
					<OfferLetterHeaderActions
						handleCreateDoc={handleCreateDoc}
					/>
				}
				searchResetConfig={{keepQueryParams: ['status', 'name']}}
				searchCustomConfigs={{customSearchKey: 'name'}}
				contentLoading={<KbListSecondaryVerticalCardLoading />}
				error={offerDataError}
			>
				<SimpleGrid cols={{xs: 1, sm: 2, md: 2, lg: 3}} spacing="sm">
					{documents?.map((doc) => (
						<KbListSecondaryVerticalCard
							t={t}
							title={doc.name}
							subTitle={`${t('created_on')} ${formatDate({dateString: doc.created_at, locale})}`}
							item={{
								...doc,
								canDeleted: !doc?.deleted,
								canRestore: doc?.deleted,
								canPreview: true,
								canEdit: !doc?.deleted
							}}
							key={doc._id}
							allowedUserTypes={[]}
							onClickDeleteButton={() =>
								onClickDeleteButton({
									docId: doc._id,
									docName: doc.name,
									deleted: !!doc.deleted
								})
							}
							actionsModalSchema={{
								type: 'danger',
								closeIcon: true,
								closeLabel: t('close')
							}}
							onClickEditButton={() =>
								onClickEditButton({docId: doc._id})
							}
							requiredPermissions={offerLetterRequiredPermissions}
							onClickPreviewButton={() =>
								onClickPreviewButton({doc})
							}
						/>
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>
			<PreviewContentModal
				previewTitle={t('preview')}
				previewContent={selectedPreviewDoc?.content || ''}
				isPreviewModalContentOpened={isPreviewModalContentOpened}
				closePreviewModalContent={closePreviewModalContent}
				previewDocName={selectedPreviewDoc?.name || ''}
			/>
		</>
	);
};
