'use client';

import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {
	getAddNewVisaButtonSchema,
	getAdminUsersExportToExcelButtonSchema
} from '@settings/_lib/utils/visa-management-schema';
import {useTranslations} from 'next-intl';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {IVisaManagementHeaderProps} from '@settings/_lib/models/visa-management.interface';
import {VISA_MANAGEMENT_PERMISSIONS} from '@settings/_lib/permissions/settings.visa-management.permissions';
import useVisaExport from '@settings/_lib/hooks/visa-management/use-visa-export';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useScreen} from '@bloovo/web-core/hooks';

const VisaManagementHeaderButtons = ({
	onClickAddButton
}: IVisaManagementHeaderProps): React.ReactNode => {
	const t = useTranslations('visa_management');
	const {isLoadingExport, exportToExcel} = useVisaExport();
	const {isMediumScreen} = useScreen();

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			w="100%"
		>
			<Box
				flex={{base: 1, lg: 'initial'}}
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
				miw="100"
			>
				<DropdownStatusSearch
					revalidateApiKey={VISA_MANAGEMENT_LINKS.GET_ALL_VISA_LIST}
					name="status"
				/>
			</Box>

			<Box flex={{base: 1, md: 'initial'}}>
				<KbButton
					schema={{
						...getAdminUsersExportToExcelButtonSchema({t}),
						loading: isLoadingExport,
						disabled: isLoadingExport,
						fullWidth: isMediumScreen
					}}
					onClick={exportToExcel}
				/>
			</Box>
			<KbProtected
				{...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementCreate()}
			>
				<Box flex={{base: 1, md: 'initial'}}>
					<KbButton
						schema={{
							...getAddNewVisaButtonSchema({t}),
							fullWidth: isMediumScreen
						}}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default VisaManagementHeaderButtons;
