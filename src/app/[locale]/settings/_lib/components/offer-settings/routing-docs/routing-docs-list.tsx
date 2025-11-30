'use client';

import {useLocale, useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import React from 'react';
import {formatDate} from '@bloovo/web-core/utils';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {RoutingDocsHeaderActions} from '@settings/_lib/components/offer-settings/routing-docs/routing-docs-header-actions';
import {useRoutingDocs} from '@settings/_lib/hooks/routing-docs/use-routing-docs';
import {KbListSecondaryVerticalCard} from '@core-adapter/_lib/components/kb-list-secondary-virtecal-card/kb-list-secondary-vertical-card';
import PreviewContentModal from '@settings/_lib/components/offer-settings/preview-content-modal';
import {KbListSecondaryVerticalCardLoading} from '@core-adapter/_lib/components/kb-list-secondary-vertical-card-loading/kb-list-secondary-vertical-card-loading';
import OfferLetter from '@public/images/offer-letter.png';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';

export const RoutingDocsList = (): React.ReactElement => {
	const t = useTranslations('routing_docs');
	const {
		isLoading,
		onClickEditButton,
		onClickDeleteButton,
		routingDocsRequiredPermissions,
		documentsData,
		onClickCreateButton,
		onClickPreviewButton,
		closePreviewModalContent,
		isPreviewModalContentOpened,
		selectedPreviewDoc,
		documentError
	} = useRoutingDocs();

	const locale = useLocale();
	const {docs: documents, totalDocs, page, totalPages} = documentsData || {};

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				headerSecondaryChildren={
					<RoutingDocsHeaderActions
						onClickCreateButton={onClickCreateButton}
					/>
				}
				error={documentError}
				searchResetConfig={{
					keepQueryParams: ['status', 'name'],
					keysToRevalidate: [OFFER_API_LINKS.ROUTING_DOCS_LIST]
				}}
				searchCustomConfigs={{customSearchKey: 'name'}}
				contentLoading={<KbListSecondaryVerticalCardLoading />}
				numberOfRightActions={2}
			>
				<SimpleGrid cols={{xs: 1, sm: 2, md: 2, lg: 3}} spacing="sm">
					{documents?.map((doc) => (
						<KbListSecondaryVerticalCard
							t={t}
							subTitle={`${t('created_on')} ${formatDate({dateString: doc.created_at, locale})}`}
							item={{
								...doc,
								canDeleted: !doc?.deleted,
								canRestore: doc?.deleted,
								canPreview: true
							}}
							key={doc._id}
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
							requiredPermissions={routingDocsRequiredPermissions}
							onClickPreviewButton={() =>
								onClickPreviewButton({doc})
							}
							imageSrc={OfferLetter.src}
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
