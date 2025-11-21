import {KbButton} from '@bloovo/web-core/ui';
import {Box, Flex} from '@mantine/core';
import React from 'react';
import {
	getAddNewUsersListButtonSchema,
	getDownloadTemplateButtonSchema,
	getExportToExcelButtonSchema,
	getImportUsersButtonSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';
import {useScreen} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {useUsersListActions} from '@users/_lib/hooks/users-list/use-users-list-actions';
import UserModal from '@users/_lib/components/admin-users-list/user-modal/user-modal';
import AdminUsersImportModal from '@/app/[locale]/(users)/_lib/components/admin-users-list/admin-users-import-modal';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';

const AdminUsersListHeaderButtons = (): React.ReactNode => {
	const {isMediumScreen} = useScreen();
	const t = useTranslations('users_list');

	const {
		handleExportUsersListToExcel,
		handleDownloadTemplate,
		openUserModal,
		closeUserModal,
		isUserModalOpened,
		openImportModal,
		closeImportModal,
		isImportModalOpened,
		isDownloadTemplateLoading,
		isExportUsersListToExcelLoading
	} = useUsersListActions();

	return (
		<>
			<Flex
				gap={{base: 'md', sm: 'sm'}}
				align="center"
				direction={{base: 'column', md: 'row'}}
				justify="space-between"
				w="100%"
			>
				<KbProtected {...SETTINGS_USERS_PERMISSIONS.canImportUsers()}>
					<Box bg="white" w={isMediumScreen ? '100%' : 'auto'}>
						<KbButton
							schema={getImportUsersButtonSchema({
								t,
								fullWidth: isMediumScreen
							})}
							onClick={openImportModal}
						/>
					</Box>
				</KbProtected>

				<KbProtected
					{...SETTINGS_USERS_PERMISSIONS.canDownloadUsersTemplate()}
				>
					<KbButton
						schema={getDownloadTemplateButtonSchema({
							t,
							fullWidth: isMediumScreen,
							loading: isDownloadTemplateLoading
						})}
						onClick={handleDownloadTemplate}
					/>
				</KbProtected>
				<KbProtected
					{...SETTINGS_USERS_PERMISSIONS.canExportUsersToExcel()}
				>
					<Box bg="white" w={isMediumScreen ? '100%' : 'auto'}>
						<KbButton
							schema={getExportToExcelButtonSchema({
								t,
								fullWidth: isMediumScreen,
								loading: isExportUsersListToExcelLoading
							})}
							onClick={handleExportUsersListToExcel}
						/>
					</Box>
				</KbProtected>
				<KbProtected
					{...SETTINGS_USERS_PERMISSIONS.canCreateAdminUser()}
				>
					<KbButton
						schema={getAddNewUsersListButtonSchema({
							t,
							fullWidth: isMediumScreen
						})}
						onClick={openUserModal}
					/>
				</KbProtected>
			</Flex>
			{isUserModalOpened && (
				<UserModal
					opened={isUserModalOpened}
					onClose={closeUserModal}
				/>
			)}
			{isImportModalOpened && (
				<AdminUsersImportModal
					opened={isImportModalOpened}
					onClose={closeImportModal}
				/>
			)}
		</>
	);
};

export default AdminUsersListHeaderButtons;
