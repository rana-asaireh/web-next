import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconArrowBarToDown, IconArrowBarUp, IconPlus} from '@tabler/icons-react';
import {useOrgStructureHeaderButtonsActions} from '@settings/_lib/hooks/organization-settings/use-organization-settings-header-actions';
import {useOrgStructureActions} from '@settings/_lib/hooks/organization-settings/use-org-structure-actions';
import {useState} from 'react';
import {OrganizationSettingsImportModal} from './organization-settings-import-modal';

const OrganizationSettingsListHeader = (): React.ReactNode => {
	const t = useTranslations('org_structure_settings');
	const {onClickAddButton, onClickDownloadTemplateButton, isDownloadingOrganizationSettingsTemplate} =
		useOrgStructureHeaderButtonsActions();
	const {requiredPermissions} = useOrgStructureActions();
	const [opened, setOpened] = useState(false);

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			w="100%"
		>
			<KbProtected requiredPermissions={requiredPermissions.add}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('download_org_structure_template'),
							rightSection: <IconArrowBarToDown size={20} stroke={2} />,
							size: 'lg',
							variant: 'light',
							loading: isDownloadingOrganizationSettingsTemplate
						}}
						onClick={onClickDownloadTemplateButton}
					/>
				</Box>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('import_org_structure'),
							fullWidth: true,
							variant: 'light',
							size: 'lg',
							rightSection: <IconArrowBarUp size={20} stroke={2} />
						}}
						onClick={() => setOpened(true)}
					/>
				</Box>
			</KbProtected>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch revalidateApiKey={ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE} />
			</Box>
			<KbProtected requiredPermissions={requiredPermissions.add}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('add_new_button'),
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
			<OrganizationSettingsImportModal opened={opened} setOpened={setOpened} />
		</Flex>
	);
};

export default OrganizationSettingsListHeader;
