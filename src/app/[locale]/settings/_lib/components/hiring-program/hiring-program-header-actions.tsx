import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {useScreen} from '@bloovo/web-core/hooks';
import {Box, Flex} from '@mantine/core';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_HIRING_PROGRAM_PERMISSIONS} from '@settings/_lib/permissions/settings.hiring-program.permissions';
import {IHiringProgramHeaderActionsProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {HIRING_PROGRAM_API_LINKS} from '@settings/_lib/constants/api';

export const HiringProgramHeaderActions = ({
	onClickCreateButton
}: IHiringProgramHeaderActionsProps): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const {isMediumScreen} = useScreen();

	return (
		<Flex gap="sm" direction={{base: 'column', sm: 'row'}} w="100%">
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
				miw={100}
			>
				<DropdownStatusSearch name="status" revalidateApiKey={HIRING_PROGRAM_API_LINKS.GET_ALL} />
			</Box>
			<KbProtected {...SETTINGS_HIRING_PROGRAM_PERMISSIONS.canCreateUpdateDeleteHiringProgram()}>
				<Box w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('create_new'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg',
							fullWidth: !!isMediumScreen
						}}
						onClick={onClickCreateButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
