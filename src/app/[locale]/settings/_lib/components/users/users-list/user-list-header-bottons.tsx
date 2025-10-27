import {KbButton} from '@bloovo/web-core/ui';
import {Box, Flex} from '@mantine/core';
import React from 'react';
import {
	getAddNewUsersListButtonSchema,
	getDownloadTemplateButtonSchema,
	getExportToExcelButtonSchema,
	getImportUsersButtonSchema
} from '@settings/_lib/utils/users/users-list/user-lists-headers-buttons.schema';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useScreen} from '@bloovo/web-core/hooks';

const UsersListHeaderButtons = ({
	t
}: {
	t: ITranslateFunction;
}): React.ReactNode => {
	const {isMediumScreen} = useScreen();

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
					// onClick={() => {}}
				/>
			</Box>

			<KbButton
				schema={getDownloadTemplateButtonSchema({
					t,
					fullWidth: isMediumScreen
				})}
				// onClick={() => {}}
			/>
			<Box bg="white" w={isMediumScreen ? '100%' : 'auto'}>
				<KbButton
					schema={getExportToExcelButtonSchema({
						t,
						fullWidth: isMediumScreen
					})}
					// onClick={() => {}}
				/>
			</Box>
			<KbButton
				schema={getAddNewUsersListButtonSchema({
					t,
					fullWidth: isMediumScreen
				})}
				// onClick={() => {}}
			/>
		</Flex>
	);
};

export default UsersListHeaderButtons;
