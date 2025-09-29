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
import {useScreen} from '@bloovo/web-core/hooks';
import {KbListSecondaryCardLoading} from '@bloovo/web-core/ui';

export const DynamicDocumentsList = (): React.ReactElement => {
	const t = useTranslations('dynamic_document');
	const {
		isLoading,
		handleDeleteConfirm,
		handleEdit,
		documentsData,
		dynamicRequiredPermissions
	} = useDynamicDocuments();
	const locale = useLocale();
	const {isLargeScreen} = useScreen();
	const {docs: documents, totalDocs, page, pages} = documentsData || {};
	const textSchema = {maw: isLargeScreen ? '60%' : '100%'};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			headerSecondaryChildren={<DynamicDocumentsHeaderActions />}
		>
			{isLoading ? (
				<KbListSecondaryCardLoading
					span={{sm: 12, lg: 6}}
					numberOfCards={10}
				/>
			) : (
				<SimpleGrid cols={{base: 1, lg: 2}} spacing="md">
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
							onClickDeleteButton={() =>
								handleDeleteConfirm({item: doc})
							}
							onClickEditButton={() =>
								handleEdit({docId: doc._id})
							}
							icon={<IconFileText stroke={1.5} size={20} />}
							requiredPermissions={dynamicRequiredPermissions}
							titleSchema={{...textSchema, fw: 500}}
							subTitleSchema={textSchema}
						/>
					))}
				</SimpleGrid>
			)}
		</KbPrimaryListLayout>
	);
};
