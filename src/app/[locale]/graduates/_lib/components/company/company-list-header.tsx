import {ReactNode} from 'react';
import {Flex, Box} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {ICompanyListHeaderProps} from '@graduates/_lib/models/company.interface';
import {COMPANIES_PERMISSIONS} from '@graduates/_lib/permissions/graduates.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {COMPANY_APIS} from '@graduates/_lib/constants/apis';

const CompanyListHeader = ({onClickAdd}: ICompanyListHeaderProps): ReactNode => {
	const t = useTranslations('company');

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', xl: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<Box
				w={{
					base: '100%',
					xs: '50%'
				}}
				miw="166px"
			>
				<DropdownStatusSearch revalidateApiKey={COMPANY_APIS.LIST({queryString: ''})} />
			</Box>
			<KbProtected {...COMPANIES_PERMISSIONS.canCreateCompany()}>
				<KbButton
					schema={{
						label: t('add'),
						leftSection: <IconPlus size={20} stroke={2} />,
						size: 'lg',
						fullWidth: false
					}}
					onClick={onClickAdd}
				/>
			</KbProtected>
		</Flex>
	);
};

export default CompanyListHeader;
