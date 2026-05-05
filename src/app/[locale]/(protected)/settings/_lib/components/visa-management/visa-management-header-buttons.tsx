'use client';

import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {getAddNewVisaButtonSchema, getExportToExcelButtonSchema} from '@settings/_lib/utils/visa-management-schema';
import {useTranslations} from 'next-intl';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {IVisaManagementHeaderProps} from '@settings/_lib/models/visa-management.interface';
import {VISA_MANAGEMENT_PERMISSIONS} from '@settings/_lib/permissions/settings.visa-management.permissions';
import useVisaExport from '@settings/_lib/hooks/visa-management/use-visa-export';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

const VisaManagementHeaderButtons = ({onClickAddButton}: IVisaManagementHeaderProps): React.ReactNode => {
	const t = useTranslations('visa_management');
	const {isLoadingExport, exportToExcel} = useVisaExport();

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
				<DropdownStatusSearch revalidateApiKey={VISA_MANAGEMENT_LINKS.GET_ALL_VISA_LIST} name="status" />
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
			<KbProtected {...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementCreate()}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							...getAddNewVisaButtonSchema({t}),
							size: 'lg'
						}}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default VisaManagementHeaderButtons;
