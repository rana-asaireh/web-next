'use client';

import {useLocale, useTranslations} from 'next-intl';
import {Grid} from '@mantine/core';
import {IconCirclePlusFilled} from '@tabler/icons-react';
import React from 'react';
import {useDynamicDocuments} from '@settings/_lib/hooks/use-dynamic-documents';
import {IDynamicDocument} from '@settings/_lib/models/dynamic-documents-interface';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IconFileText} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {DYNAMIC_DOCUMENTS_API} from '@settings/_lib/constants/api';
import {KbButton} from '@bloovo/web-core/ui';
import {formatDate} from '@bloovo/web-core/utils';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';
import {DynamicDocumentsListLoading} from '@settings/_lib/components/dynamic-documents/dynamic-documents-list-loading';

export const DynamicDocumentsList = (): React.ReactElement => {
	const t = useTranslations('dynamic_document');
	const {
		isLoading,
		filterOptions,
		handleDeleteConfirm,
		handleEdit,
		documentsData
	} = useDynamicDocuments();
	const locale = useLocale();
	const {docs: documents, totalDocs, page, pages} = documentsData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			headerSecondaryChildren={
				<>
					<DropdownStatusSearch
						revalidateApiKey={DYNAMIC_DOCUMENTS_API.GET_ALL}
						name="status"
						defaultSelectedValue="all"
						options={filterOptions}
					/>
					<KbButton
						schema={{
							label: t('create_new'),
							leftSection: (
								<IconCirclePlusFilled size={16} stroke={1.5} />
							),
							size: 'lg'
						}}
					/>
				</>
			}
		>
			<Grid gutter="md">
				{isLoading ? (
					<DynamicDocumentsListLoading />
				) : (
					documents?.map((doc: IDynamicDocument) => (
						<Grid.Col
							key={doc?._id}
							span={{base: 12, md: 6}}
							h={'100%'}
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
								hasPermission={() => true}
								isAllowedUserTypeToPerformAction={() => true}
								icon={
									<IconFileText
										stroke={1.5}
										color="var(--mantine-color-primary-5)"
										size={20}
									/>
								}
								requiredPermissions={{
									add:
										ADMIN_SETTINGS_PERMISSIONS.canCreateDynamicDocumentsSettingsPage()
											.requiredPermissions || [],
									deleteRestore:
										ADMIN_SETTINGS_PERMISSIONS.canDeleteDynamicDocumentsSettingsPage()
											.requiredPermissions || [],
									edit:
										ADMIN_SETTINGS_PERMISSIONS.canEditDynamicDocumentsSettingsPage()
											.requiredPermissions || []
								}}
							/>
						</Grid.Col>
					))
				)}
			</Grid>
		</KbPrimaryListLayout>
	);
};
