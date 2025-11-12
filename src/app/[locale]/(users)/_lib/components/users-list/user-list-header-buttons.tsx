import {KbButton} from '@bloovo/web-core/ui';
import {Box, Flex} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import React from 'react';
import {
	getAddNewUsersListButtonSchema,
	getDownloadTemplateButtonSchema,
	getExportToExcelButtonSchema,
	getImportUsersButtonSchema
} from '@settings/_lib/utils/users/users-list/user-lists-headers-buttons.schema';
import {useScreen} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {useUsersListActions} from '@users/_lib/hooks/users-list/use-users-list-actions';
import UserModal from '@users/_lib/components/users-list/user-modal';
import ImportUsersModal from '@users/_lib/components/users-list/import-users-modal';

const UsersListHeaderButtons = (): React.ReactNode => {
	const {isMediumScreen} = useScreen();
	const t = useTranslations('settings_users_list');
	const [opened, {open, close}] = useDisclosure(false);
	const [
		isImportModalOpened,
		{open: openImportModal, close: closeImportModal}
	] = useDisclosure(false);
	const {
		handleExportUsersListToExcel,
		handleDownloadTemplate,
		handleImportUsers
	} = useUsersListActions({onOpenImportModal: openImportModal});

	return (
		<>
			<Flex
				gap={{base: 'md', sm: 'sm'}}
				align="center"
				direction={{base: 'column', md: 'row'}}
				justify="space-between"
				w="100%"
			>
				<Box bg="white" w={isMediumScreen ? '100%' : 'auto'}>
					<KbButton
						schema={getImportUsersButtonSchema({
							t,
							fullWidth: isMediumScreen
						})}
						onClick={handleImportUsers}
					/>
				</Box>

				<KbButton
					schema={getDownloadTemplateButtonSchema({
						t,
						fullWidth: isMediumScreen
					})}
					onClick={handleDownloadTemplate}
				/>
				<Box bg="white" w={isMediumScreen ? '100%' : 'auto'}>
					<KbButton
						schema={getExportToExcelButtonSchema({
							t,
							fullWidth: isMediumScreen
						})}
						onClick={handleExportUsersListToExcel}
					/>
				</Box>
				<KbButton
					schema={getAddNewUsersListButtonSchema({
						t,
						fullWidth: isMediumScreen
					})}
					onClick={open}
				/>
			</Flex>
			<UserModal opened={opened} onClose={close} />
			<ImportUsersModal
				opened={isImportModalOpened}
				onClose={closeImportModal}
			/>
		</>
	);
};

export default UsersListHeaderButtons;
