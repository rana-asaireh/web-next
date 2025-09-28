'use client';

import {useLocale, useTranslations} from 'next-intl';
import {Grid} from '@mantine/core';
import React from 'react';
import {useDynamicDocuments} from '@settings/_lib/hooks/use-dynamic-documents';
import {IDynamicDocument} from '@settings/_lib/models/dynamic-documents-interface';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IconFileText} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {formatDate} from '@bloovo/web-core/utils';
import {DynamicDocumentsListLoading} from '@settings/_lib/components/dynamic-documents/dynamic-documents-list-loading';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {DynamicDocumentsHeaderActions} from '@settings/_lib/components/dynamic-documents/dynamic-documents-header-actions';
import {useScreen} from '@bloovo/web-core/hooks';

export const DynamicDocumentsList = (): React.ReactElement => {
	const t = useTranslations('dynamic_document');
	const {isLoading, handleDeleteConfirm, handleEdit, documentsData} =
		useDynamicDocuments();
	const locale = useLocale();
	const {isLargeScreen} = useScreen();
	const {docs: documents, totalDocs, page, pages} = documentsData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			headerSecondaryChildren={<DynamicDocumentsHeaderActions />}
		>
			<Grid gutter="md">
				{isLoading ? (
					<DynamicDocumentsListLoading />
				) : (
					documents?.map((doc: IDynamicDocument) => (
						<Grid.Col
							key={doc?._id}
							span={{base: 12, md: 6}}
							h="100%"
						>
							<KbListSecondaryCard
								t={t}
								title={doc.name}
								subTitle={`${t('created_on')} ${formatDate({dateString: doc.created_at, locale})}`}
								item={{
									...doc,
									canDeleted: !doc?.deleted,
									canRestore: doc?.deleted
								}}
								key={doc._id}
								allowedUserTypes={[]}
								onClickDeleteButton={() =>
									handleDeleteConfirm({item: doc})
								}
								onClickEditButton={() => handleEdit(doc)}
								icon={<IconFileText stroke={1.5} size={20} />}
								requiredPermissions={{
									add:
										SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettingsPage()
											.requiredPermissions || [],
									deleteRestore:
										SETTINGS_OFFERS_PERMISSIONS.canDeleteDynamicDocumentsSettingsPage()
											.requiredPermissions || [],
									edit:
										SETTINGS_OFFERS_PERMISSIONS.canEditDynamicDocumentsSettingsPage()
											.requiredPermissions || []
								}}
								titleSchema={{
									maw: isLargeScreen ? '60%' : '100%'
								}}
								subTitleSchema={{
									maw: isLargeScreen ? '60%' : '100%'
								}}
							/>
						</Grid.Col>
					))
				)}
			</Grid>
		</KbPrimaryListLayout>
	);
};
