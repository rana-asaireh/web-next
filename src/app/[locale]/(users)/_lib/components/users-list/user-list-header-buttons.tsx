import {KbButton} from '@bloovo/web-core/ui';
import {Box, Flex} from '@mantine/core';
import React from 'react';
import {
	getAddNewUsersListButtonSchema,
	getDownloadTemplateButtonSchema,
	getExportToExcelButtonSchema,
	getImportUsersButtonSchema
} from '@settings/_lib/utils/users/users-list/user-lists-headers-buttons.schema';
import {useScreen} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
// import {useUsersListActions} from '@users/_lib/hooks/users-list/use-users-list-actions';

const UsersListHeaderButtons = (): React.ReactNode => {
	const {isMediumScreen} = useScreen();
	const t = useTranslations('settings_users_list');
	// const {handleExportUsersListToExcel} = useUsersListActions();

	return (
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
				/>
			</Box>

			<KbButton
				schema={getDownloadTemplateButtonSchema({
					t,
					fullWidth: isMediumScreen
				})}
			/>
			<Box bg="white" w={isMediumScreen ? '100%' : 'auto'}>
				<KbButton
					schema={getExportToExcelButtonSchema({
						t,
						fullWidth: isMediumScreen
					})}
					// onClick={handleExportUsersListToExcel}
				/>
			</Box>
			<KbButton
				schema={getAddNewUsersListButtonSchema({
					t,
					fullWidth: isMediumScreen
				})}
			/>
		</Flex>
	);
};

export default UsersListHeaderButtons;
