import {KbButton} from '@bloovo/web-core/ui';
import {Box, Flex} from '@mantine/core';
import React from 'react';
import {
	getAdminUsersAddNewUsersListButtonSchema,
	getAdminUsersDownloadTemplateButtonSchema,
	getAdminUsersExportToExcelButtonSchema,
	getImportAdminUsersButtonSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';
import {useTranslations} from 'next-intl';
import {useAdminUsersListActions} from '@/app/[locale]/(users)/_lib/hooks/users-list/use-admin-users-list-actions';
import SubmitAdminUserModal from '@/app/[locale]/(users)/_lib/components/admin-users-list/submit-admin-user-modal/submit-admin-user-modal';
import AdminUsersImportModal from '@/app/[locale]/(users)/_lib/components/admin-users-list/admin-users-import-modal';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';

const AdminUsersListHeaderButtons = (): React.ReactNode => {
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
	} = useAdminUsersListActions();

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
					<Box bg="white" w={{base: '100%', md: 'auto'}}>
						<KbButton
							schema={getImportAdminUsersButtonSchema({
								t,
								fullWidth: true
							})}
							onClick={openImportModal}
						/>
					</Box>
				</KbProtected>

				<KbProtected
					{...SETTINGS_USERS_PERMISSIONS.canDownloadUsersTemplate()}
				>
					<Box w={{base: '100%', md: 'auto'}}>
						<KbButton
							schema={getAdminUsersDownloadTemplateButtonSchema({
								t,
								fullWidth: true,
								loading: isDownloadTemplateLoading
							})}
							onClick={handleDownloadTemplate}
						/>
					</Box>
				</KbProtected>
				<KbProtected
					{...SETTINGS_USERS_PERMISSIONS.canExportUsersToExcel()}
				>
					<Box bg="white" w={{base: '100%', md: 'auto'}}>
						<KbButton
							schema={getAdminUsersExportToExcelButtonSchema({
								t,
								fullWidth: true,
								loading: isExportUsersListToExcelLoading
							})}
							onClick={handleExportUsersListToExcel}
						/>
					</Box>
				</KbProtected>
				<KbProtected
					{...SETTINGS_USERS_PERMISSIONS.canCreateAdminUser()}
				>
					<Box w={{base: '100%', md: 'auto'}}>
						<KbButton
							schema={getAdminUsersAddNewUsersListButtonSchema({
								t,
								fullWidth: true
							})}
							onClick={openUserModal}
						/>
					</Box>
				</KbProtected>
			</Flex>
			{isUserModalOpened && (
				<SubmitAdminUserModal
					opened={isUserModalOpened}
					onClose={closeUserModal}
				/>
			)}
			<AdminUsersImportModal
				opened={isImportModalOpened}
				onClose={closeImportModal}
			/>
		</>
	);
};

export default AdminUsersListHeaderButtons;
