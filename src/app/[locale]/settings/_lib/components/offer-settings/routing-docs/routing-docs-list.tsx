'use client';

import {useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {RoutingDocsHeaderActions} from '@settings/_lib/components/offer-settings/routing-docs/routing-docs-header-actions';
import {useRoutingDocs} from '@settings/_lib/hooks/routing-docs/use-routing-docs';
import PreviewContentModal from '@settings/_lib/components/offer-settings/preview-content-modal';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {OfferCard} from '@settings/(main-layout-with-side-navigation)/offer-settings/_lib/components/offer-card/offer-card';
import {OfferCardLoading} from '@settings/(main-layout-with-side-navigation)/offer-settings/_lib/components/offer-card-loading/offer-card-loading';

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
				contentLoading={<OfferCardLoading />}
				numberOfRightActions={2}
			>
				<SimpleGrid cols={{xs: 1, sm: 2, md: 2, lg: 3}} spacing="sm">
					{documents?.map((doc) => (
						<OfferCard
							key={doc._id}
							item={{
								...doc,
								canDeleted: !doc?.deleted,
								canRestore: doc?.deleted,
								canPreview: true
							}}
							requiredPermissions={routingDocsRequiredPermissions}
							t={t}
							onClickDeleteButton={() =>
								onClickDeleteButton({
									docId: doc._id,
									docName: doc.name,
									deleted: !!doc.deleted
								})
							}
							onClickEditButton={() =>
								onClickEditButton({docId: doc._id})
							}
							onClickPreviewButton={() =>
								onClickPreviewButton({doc})
							}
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
