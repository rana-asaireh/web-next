import {KbButton} from '@bloovo/web-core/ui';
import {Box, Flex} from '@mantine/core';
import React from 'react';
import {
	getAddNewUsersListButtonSchema,
	getDownloadTemplateButtonSchema,
	getExportToExcelButtonSchema,
	getImportUsersButtonSchema
} from '@/app/[locale]/(users)/_lib/utils/users-list/user-lists-headers-buttons.schema';
import {useScreen} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {useUsersListActions} from '@users/_lib/hooks/users-list/use-users-list-actions';
import UserModal from '@users/_lib/components/users-list/user-modal';
import ImportUsersModal from '@users/_lib/components/users-list/import-users-modal';

const UsersListHeaderButtons = (): React.ReactNode => {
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
				<Box bg="white" w={isMediumScreen ? '100%' : 'auto'}>
					<KbButton
						schema={getImportUsersButtonSchema({
							t,
							fullWidth: isMediumScreen
						})}
						onClick={openImportModal}
					/>
				</Box>

				<KbButton
					schema={getDownloadTemplateButtonSchema({
						t,
						fullWidth: isMediumScreen,
						loading: isDownloadTemplateLoading
					})}
					onClick={handleDownloadTemplate}
				/>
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
				<KbButton
					schema={getAddNewUsersListButtonSchema({
						t,
						fullWidth: isMediumScreen
					})}
					onClick={openUserModal}
				/>
			</Flex>
			<UserModal opened={isUserModalOpened} onClose={closeUserModal} />
			<ImportUsersModal
				opened={isImportModalOpened}
				onClose={closeImportModal}
			/>
		</>
	);
};

export default UsersListHeaderButtons;
