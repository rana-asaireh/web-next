import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {DYNAMIC_DOCUMENTS_API_LINKS} from '@settings/_lib/constants/api';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_DYNAMIC_DOCUMENTS_PERMISSIONS} from '@settings/_lib/permissions/settings.dynamic-documents.permissions';

export const DynamicDocumentsHeaderActions = ({handleCreateDoc}: {handleCreateDoc: () => void}): React.ReactElement => {
	const t = useTranslations('dynamic_document');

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
				<DropdownStatusSearch
					revalidateApiKey={DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST}
					name="status"
				/>
			</Box>
			<KbProtected {...SETTINGS_DYNAMIC_DOCUMENTS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('create_new'),
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={handleCreateDoc}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
