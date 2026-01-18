import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconDownload, IconFileDownload, IconPlus} from '@tabler/icons-react';
import {
	useOrgStructureActions,
	useOrgStructureItemActions
} from '@settings/_lib/hooks/org-structure/use-org-structure-actions';
import {useOrgStructureImport} from '@settings/_lib/hooks/org-structure/use-org-structure-import';
import {OrgStructureImportModal} from './org-structure-import-modal';

const OrgStructureListHeader = (): React.ReactNode => {
	const t = useTranslations('org_structure_settings');
	const {onClickAddButton, onClickDownloadTemplateButton} = useOrgStructureActions();
	const {requiredPermissions} = useOrgStructureItemActions({});
	const {setOpened} = useOrgStructureImport();

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', xl: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<KbButton
				schema={{
					label: t('import_org_structure'),
					variant: 'default',
					rightSection: <IconFileDownload size={20} stroke={2} />,
					size: 'lg'
				}}
				onClick={() => setOpened(true)}
			/>
			<KbButton
				schema={{
					label: t('download_org_structure_template'),
					rightSection: <IconDownload size={20} stroke={2} />,
					size: 'lg'
				}}
				onClick={onClickDownloadTemplateButton}
			/>
			<Box
				w={{
					base: '100%',
					xs: '50%'
				}}
				miw="166px"
			>
				<DropdownStatusSearch revalidateApiKey={ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE} />
			</Box>
			<KbProtected requiredPermissions={requiredPermissions.add}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('add_new_button'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
			<OrgStructureImportModal />
		</Flex>
	);
};

export default OrgStructureListHeader;
