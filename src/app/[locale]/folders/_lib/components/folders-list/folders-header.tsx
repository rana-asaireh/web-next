'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconPlus} from '@tabler/icons-react';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folder.permissions';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FolderModal} from '@folders/_lib/components/folders-list/folder-modal';
import {useFolderActions} from '@folders/_lib/hooks/folders-list/use-folder-actions';

export const FoldersHeader = (): React.ReactElement => {
	const t = useTranslations('folders');
	const {isMediumScreen} = useScreen();
	const {isOpenFolderModal, selectedFolder, handleCreateClick, handleCloseModal} = useFolderActions();

	return (
		<>
			<Flex gap="sm" direction={{base: 'column', sm: 'row'}} w="100%">
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 166
					}}
					miw={100}
				>
					<DropdownStatusSearch revalidateApiKey={FOLDERS_APIS.GET_ALL_FOLDERS} />
				</Box>
				<KbProtected {...FOLDERS_PERMISSIONS.canCreateFolder()}>
					<Box w={{base: '100%', lg: 'auto'}}>
						<KbButton
							schema={{
								label: t('create_new'),
								leftSection: <IconPlus size={20} stroke={2} />,
								size: 'lg',
								fullWidth: !!isMediumScreen
							}}
							onClick={handleCreateClick}
						/>
					</Box>
				</KbProtected>
			</Flex>
			<FolderModal
				folder={selectedFolder}
				isOpenFolderModal={isOpenFolderModal}
				modalTitle={t('create_new_folder')}
				submitLabel={t('create')}
				onClose={handleCloseModal}
			/>
		</>
	);
};
