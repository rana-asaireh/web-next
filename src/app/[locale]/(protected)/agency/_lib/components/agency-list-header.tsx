import {ReactNode} from 'react';
import {Box, Flex} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {IAgencyListHeaderProps} from '@agency/_lib/models/agency.interface';
import AgencyFormModal from './agency-form-modal';

export const AgencyListHeader = ({queryString}: IAgencyListHeaderProps): ReactNode => {
	const t = useTranslations('agency');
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
					<DropdownStatusSearch name="status" revalidateApiKey={AGENCY_APIS.SEARCH()} />
				</Box>
				<KbProtected {...AGENCY_PERMISSIONS.canCreateAgency()}>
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
								label: t('create_new')
							}}
							onClick={open}
						/>
					</Box>
				</KbProtected>
			</Flex>

			<AgencyFormModal opened={opened} onClose={close} queryString={queryString} />
		</>
	);
};

export default AgencyListHeader;
