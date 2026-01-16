import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import {
	useOrgStructureActions,
	useOrgStructureItemActions
} from '@settings/_lib/hooks/org-structure/use-org-structure-actions';

const OrgStructureListHeader = (): React.ReactNode => {
	const t = useTranslations('org_structure_settings');
	const {onClickAddButton} = useOrgStructureActions();
	const {requiredPermissions} = useOrgStructureItemActions({});

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<Box
				w={{
					base: '100%',
					xs: '50%',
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
							fullWidth: true,
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default OrgStructureListHeader;
