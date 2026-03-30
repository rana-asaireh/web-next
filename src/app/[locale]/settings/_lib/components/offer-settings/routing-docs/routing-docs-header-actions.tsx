import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IconPlus} from '@tabler/icons-react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

export const RoutingDocsHeaderActions = ({
	onClickCreateButton
}: {
	onClickCreateButton: () => void;
}): React.ReactElement => {
	const t = useTranslations('routing_docs');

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
				<DropdownStatusSearch revalidateApiKey={OFFER_API_LINKS.ROUTING_DOCS_LIST} name={'status'} />
			</Box>
			<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateRoutingDocsSettings()}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						onClick={onClickCreateButton}
						schema={{
							label: t('create_new'),
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
