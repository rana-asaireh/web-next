'use client';

import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {
	getAddNewVisaButtonSchema,
	getExportToExcelButtonSchema
} from '@settings/_lib/utils/visa-management-schema';
import {useTranslations} from 'next-intl';

import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {IVisaManagementHeaderProps} from '@settings/_lib/models/visa-management.interface';
import {VISA_MANAGEMENT_PERMISSIONS} from '@/app/[locale]/settings/_lib/permissions/settings.visa-management.permissions';
import useVisaExport from '@settings/_lib/hooks/visa-management/use-visa-export';
import {useSearchParams} from 'next/navigation';
import DropdownStatusSearch from '@/app/[locale]/(theme)/_lib/components/dropdown-status-search/dropdown-status-search';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

const VisaManagementHeaderButtons = ({
	onClickAddButton
}: IVisaManagementHeaderProps): React.ReactNode => {
	const t = useTranslations('settings_visa_management');
	const searchParams = useSearchParams();

	const searchQuery = searchParams.get('term') || '';
	const initialFilter = searchParams.get('filter') || 'active';
	const {isLoadingExport, exportToExcel} = useVisaExport({
		searchQuery,
		searchFilter: initialFilter
	});

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<Box flex={1} w={{base: '100%', lg: 'auto'}} miw="100">
				<DropdownStatusSearch
					revalidateApiKey={VISA_MANAGEMENT_LINKS.GET_ALL_VISA_LIST}
				/>
			</Box>

			<Box flex={1} w={{base: '100%', lg: 'auto'}}>
				<KbButton
					schema={{
						...getExportToExcelButtonSchema({t}),
						loading: isLoadingExport,
						disabled: isLoadingExport
					}}
					onClick={exportToExcel}
				/>
			</Box>
			<KbProtected
				{...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementCreate()}
			>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={getAddNewVisaButtonSchema({t})}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default VisaManagementHeaderButtons;
