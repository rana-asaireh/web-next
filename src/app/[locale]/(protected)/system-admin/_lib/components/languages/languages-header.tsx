'use client';

import {ReactNode} from 'react';
import {Box, Flex} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import LanguagesSubmitModal from '@system-admin/_lib/components/languages/languages-modal';

export const LanguagesHeader = ({queryString}: {queryString: string}): ReactNode => {
	const t = useTranslations('languages');
	const [opened, {open, close}] = useDisclosure(false);

	return (
		<>
			<Flex w="100%" gap="sm" direction={{base: 'column', xs: 'row'}}>
				<Box
					flex={1}
					w={{
						base: '100%',
						xs: '100%',
						md: '50%',
						lg: 166
					}}
				>
					<DropdownStatusSearch name="status" revalidateApiKey={queryString} />
				</Box>
				<KbProtected {...SYSTEM_ADMIN_PERMISSIONS.canViewLanguagesTab()}>
					<Box
						flex={1}
						w={{
							base: '100%',
							xs: '100%',
							md: '50%',
							lg: 166
						}}
					>
						<KbButton
							schema={{
								leftSection: <IconPlus size={16} />,
								variant: 'filled',
								size: 'lg',
								label: t('create_new_language')
							}}
							onClick={open}
						/>
					</Box>
				</KbProtected>
			</Flex>

			<LanguagesSubmitModal opened={opened} onCloseAction={close} />
		</>
	);
};

export default LanguagesHeader;
