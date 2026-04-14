import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_HIRING_PROGRAM_PERMISSIONS} from '@settings/_lib/permissions/settings.hiring-program.permissions';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {HIRING_PROGRAM_API_LINKS} from '@settings/_lib/constants/api';

export const HiringProgramHeader = ({onClickCreateButton}: {onClickCreateButton: () => void}): React.ReactElement => {
	const t = useTranslations('hiring_program');

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			w="100%"
		>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch name="status" revalidateApiKey={HIRING_PROGRAM_API_LINKS.GET_ALL} />
			</Box>
			<KbProtected {...SETTINGS_HIRING_PROGRAM_PERMISSIONS.canViewHiringProgramSettingsPage({})}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('create_new'),
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={onClickCreateButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
