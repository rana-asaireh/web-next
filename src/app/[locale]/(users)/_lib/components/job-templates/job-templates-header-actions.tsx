import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {JOB_TEMPLATES_APIS} from '@users/_lib/constants/apis';

export const JobTemplatesHeaderActions = ({handleCreateDoc}: {handleCreateDoc: () => void}): React.ReactElement => {
	const t = useTranslations('job_templates');

	return (
		<Flex gap="sm" w="100%" direction={{base: 'column', xs: 'row'}}>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 137
				}}
			>
				<DropdownStatusSearch revalidateApiKey={JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST} name="status" />
			</Box>

			<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 137
					}}
				>
					<KbButton
						schema={{
							label: t('create_new'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={handleCreateDoc}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
