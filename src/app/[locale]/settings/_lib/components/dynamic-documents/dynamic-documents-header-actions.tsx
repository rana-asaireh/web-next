import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {DYNAMIC_DOCUMENTS_API_LINKS} from '@settings/_lib/constants/api';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

export const DynamicDocumentsHeaderActions = ({
	handleCreateDoc
}: {
	handleCreateDoc: () => void;
}): React.ReactElement => {
	const t = useTranslations('dynamic_document');

	return (
		<Flex gap="sm" w="100%" direction={{base: 'column', xs: 'row'}}>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					xs: '50%',
					xl: '50%',
					md: 166,
					lg: 166
				}}
			>
				<DropdownStatusSearch
					revalidateApiKey={
						DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST
					}
				/>
			</Box>
			<KbProtected
				{...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}
			>
				<Box
					x
					w={{
						base: '100%',
						xs: '50%',
						sm: '50%',
						xl: '50%',
						md: 166,
						lg: 166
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
