import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IconPlus} from '@tabler/icons-react';
import {useScreen} from '@bloovo/web-core/hooks';
import {Box} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {ROUTING_DOCS_API} from '@settings/_lib/constants/api';
import {SETTINGS_ROUTING_DOCS_PERMISSIONS} from '@settings/_lib/permissions/settings.routing.docs.permissions';

export const RoutingDocsHeaderActions = ({
	onClickCreateButton
}: {
	onClickCreateButton: () => void;
}): React.ReactElement => {
	const t = useTranslations('routing_docs');
	const {isMediumScreen} = useScreen();

	return (
		<>
			<Box w="100%">
				<DropdownStatusSearch
					revalidateApiKey={ROUTING_DOCS_API.ROUTING_DOCS_LIST}
					name={'status'}
				/>
			</Box>
			<Box w={{base: '100%', md: 'auto'}}>
				<KbProtected
					{...SETTINGS_ROUTING_DOCS_PERMISSIONS.canCreateRoutingDocsSettings()}
				>
					<KbButton
						onClick={onClickCreateButton}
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
