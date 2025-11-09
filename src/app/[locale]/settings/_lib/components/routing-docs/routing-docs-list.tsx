'use client';

import {useLocale, useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import React from 'react';
import {formatDate} from '@bloovo/web-core/utils';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {RoutingDocsHeaderActions} from '@settings/_lib/components/routing-docs/routing-docs-header-actions';
import {useRoutingDocs} from '@settings/_lib/hooks/routing-docs/use-routing-docs';
import {KbListSecondaryVerticalCard} from '@core-adapter/_lib/components/kb-list-secondary-virtecal-card/kb-list-secondary-vertical-card';
import {KbListSecondaryVerticalCardLoading} from '@bloovo/web-core/ui';
import PreviewModalContentModal from '@settings/_lib/components/routing-docs/preview-modal-content-modal';

export const RoutingDocsList = (): React.ReactElement => {
	const t = useTranslations('offer_letter.routing_docs');
	const {
		isLoading,
		handleDeleteConfirm,
		handleEdit,
		routingDocsRequiredPermissions,
		documentsData,
		handleCreateDoc,
		onClickPreviewButton,
		closePreviewModalContent,
		isPreviewModalContentOpened,
		selectedPreviewDoc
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
						handleCreateDoc={handleCreateDoc}
					/>
				}
				searchResetConfig={{keepQueryParams: ['status', 'term']}}
				searchCustomConfigs={{customSearchKey: 'name'}}
				contentLoading={<KbListSecondaryVerticalCardLoading />}
			>
				<SimpleGrid cols={{xs: 1, sm: 2, md: 2, lg: 3}} spacing="md">
					{documents?.map((doc) => (
						<KbListSecondaryVerticalCard
							t={t}
							title={doc.name}
							subTitle={`${t('created_on')} ${formatDate({dateString: doc.created_at, locale})}`}
							item={{
								...doc,
								canDeleted: !doc?.deleted,
								canRestore: doc?.deleted,
								canPreview: true
							}}
							key={doc._id}
							allowedUserTypes={[]}
							onClickDeleteButton={() =>
								handleDeleteConfirm({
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
								handleEdit({docId: doc._id})
							}
							requiredPermissions={routingDocsRequiredPermissions}
							onClickPreviewButton={() =>
								onClickPreviewButton({doc})
							}
							itemTitle={doc.name}
						/>
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>
			<PreviewModalContentModal
				previewTitle={t('preview')}
				previewContent={selectedPreviewDoc?.content || ''}
				isPreviewModalContentOpened={isPreviewModalContentOpened}
				closePreviewModalContent={closePreviewModalContent}
				previewDocName={selectedPreviewDoc?.name || ''}
			/>
		</>
	);
};
