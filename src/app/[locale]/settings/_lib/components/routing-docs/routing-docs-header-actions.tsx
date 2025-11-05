import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IconPlus} from '@tabler/icons-react';
import {useScreen} from '@bloovo/web-core/hooks';
import {Box} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {ROUTING_DOCS_API} from '@settings/_lib/constants/api';

export const RoutingDocsHeaderActions = ({
	handleCreateDoc
}: {
	handleCreateDoc: () => void;
}): React.ReactElement => {
	const t = useTranslations('offer_letter.routing_docs');
	const {isMediumScreen} = useScreen();

	return (
		<>
			<Box w="100%">
				<DropdownStatusSearch
					revalidateApiKey={ROUTING_DOCS_API.LIST}
				/>
			</Box>
			<Box w={{base: '100%', md: 'auto'}}>
				<KbProtected
					{...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}
				>
					<KbButton
						onClick={handleCreateDoc}
						schema={{
							label: t('create_new'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg',
							fullWidth: !!isMediumScreen
						}}
					/>
				</KbProtected>
			</Box>
		</>
	);
};
