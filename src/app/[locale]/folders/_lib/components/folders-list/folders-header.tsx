'use client';

import React, {useState} from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconPlus} from '@tabler/icons-react';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folders-list.permissions';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FOLDERS_QUERY_KEYS} from '@folders/_lib/constants/constant';
import {FolderModal} from '@folders/_lib/components/folders-list/folder-modal';

export const FoldersHeader = (): React.ReactElement => {
	const t = useTranslations('folders');
	const {isMediumScreen} = useScreen();
	const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

	const handleCreateClick = () => {
		setIsCreateModalOpen(true);
	};

	const handleCloseModal = () => {
		setIsCreateModalOpen(false);
	};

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
					<DropdownStatusSearch
						revalidateApiKey={FOLDERS_APIS.GET_ALL_FOLDERS}
						name={FOLDERS_QUERY_KEYS.STATUS}
						defaultSelectedValue="active"
					/>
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
			<FolderModal state={{isOpen: isCreateModalOpen, folder: undefined}} onClose={handleCloseModal} />
		</>
	);
};
