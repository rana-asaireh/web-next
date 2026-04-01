import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useSharedDocuments} from '@agency/_lib/hooks/shared-documents/use-shared-documents';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {Box, SimpleGrid} from '@mantine/core';
import {ISharedDocuments} from '@agency/_lib/models/shared-documents.interface';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {useTranslations} from 'next-intl';
import {SharedDocumentsCard} from '@agency/_lib/components/shared-documents/shared-documents-card';
import {SETTINGS_DYNAMIC_DOCUMENTS_PERMISSIONS} from '@settings/_lib/permissions/settings.dynamic-documents.permissions';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {CreateDocumentModal} from '@agency/_lib/components/shared-documents/create-document-modal';

export const SharedDocumentsList = ({agencyId}: {agencyId: string}): React.ReactElement => {
	const t = useTranslations('agency');
	const {
		page,
		totalPages,
		isLoading,
		documentsList,
		onClickEditButton,
		onClickDeleteButton,
		isCreateDocModalOpen,
		onCloseEmployeeForm,
		openCreateDocModal,
		selectedDocument,
		sharedDocumentsRequiredPermissions
	} = useSharedDocuments({agencyId});

	return (
		<KbPrimaryListLayout
			page={page}
			pages={totalPages}
			isLoading={isLoading}
			totalDocs={documentsList?.docs?.length}
			searchResetConfig={{
				keysToRevalidate: [AGENCY_APIS.GET_SHARED_DOCUMENTS({agencyId})]
			}}
			headerSecondaryChildren={
				<KbProtected {...SETTINGS_DYNAMIC_DOCUMENTS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
					<Box flex={1} w={{base: '100%', lg: 'auto'}}>
						<KbButton
							schema={{
								label: t('create_new'),
								size: 'lg',
								leftSection: <IconPlus size={20} stroke={2} />
							}}
							onClick={openCreateDocModal}
						/>
					</Box>
				</KbProtected>
			}
		>
			<SimpleGrid cols={{base: 1, lg: 2}}>
				{documentsList?.docs?.map((document: ISharedDocuments) => {
					return (
						<SharedDocumentsCard
							key={document._id}
							document={document}
							requiredPermissions={sharedDocumentsRequiredPermissions}
							onClickEditButton={onClickEditButton}
							onClickDeleteButton={onClickDeleteButton}
						/>
					);
				})}
			</SimpleGrid>
			<CreateDocumentModal
				opened={isCreateDocModalOpen}
				onClose={onCloseEmployeeForm}
				selectedDocument={selectedDocument}
				agencyId={agencyId}
			/>
		</KbPrimaryListLayout>
	);
};
