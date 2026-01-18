'use client';

import {useLocale, useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import React from 'react';
import {useDynamicDocuments} from '@settings/_lib/hooks/use-dynamic-documents';
import {IDynamicDocument} from '@settings/_lib/models/dynamic-documents-interface';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IconFileText} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {formatDate} from '@bloovo/web-core/utils';
import {DynamicDocumentsHeaderActions} from '@settings/_lib/components/dynamic-documents/dynamic-documents-header-actions';
import {DYNAMIC_DOCUMENTS_API_LINKS} from '@settings/_lib/constants/api';

export const DynamicDocumentsList = (): React.ReactElement => {
	const t = useTranslations('dynamic_document');
	const {
		isLoading,
		handleDeleteConfirm,
		handleEdit,
		dynamicDocumentsRequiredPermissions,
		documentsData,
		handleCreateDoc,
		documentsError
	} = useDynamicDocuments();

	const locale = useLocale();
	const {docs: documents, totalDocs, page, pages} = documentsData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			headerSecondaryChildren={<DynamicDocumentsHeaderActions handleCreateDoc={handleCreateDoc} />}
			searchResetConfig={{
				keepQueryParams: ['status', 'term'],
				keysToRevalidate: [DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST]
			}}
			searchCustomConfigs={{customSearchKey: 'name'}}
			error={documentsError}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{documents?.map((doc: IDynamicDocument) => (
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
						onClickDeleteButton={() => handleDeleteConfirm({item: doc})}
						actionsModalSchema={{
							type: 'danger',
							closeIcon: true
						}}
						onClickEditButton={() => handleEdit({docId: doc._id})}
						icon={<IconFileText stroke={1.5} size={20} />}
						requiredPermissions={dynamicDocumentsRequiredPermissions}
						titleSchema={{fw: 500}}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
