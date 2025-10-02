'use client';

import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {RECORD_STATUS_OPTIONS} from '@settings/_lib/constants/record-status.constants';
import {
	getAddNewVisaButtonSchema,
	getExportToExcelButtonSchema
} from '@settings/_lib/utils/visa-management-schema';
import {useTranslations} from 'next-intl';

import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {IVisaManagementHeaderProps} from '@settings/_lib/models/visa-management.interface';
import {getVisaStatusOptions} from '@settings/_lib/constants/record-status.constants';
import {VISA_MANAGEMENT_PERMISSIONS} from '@settings/_lib/permissions/visa-management.permissions';
import useLoggedInUserPermissions from '@/app/[locale]/(users)/_lib/hooks/use-logged-in-user-permissions';
import {KbProtected} from '@bloovo/web-core/ui';
import useVisaExport from '@settings/_lib/hooks/visa-management/use-visa-export';
import {useSearchParams} from 'next/navigation';
import DropdownStatusSearch from '@/app/[locale]/(theme)/_lib/components/dropdown-status-search/dropdown-status-search';

const VisaManagementHeaderButtons = ({
	onClickAddButton
}: IVisaManagementHeaderProps): React.ReactNode => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const t = useTranslations('settings_visa_management');
	const searchParams = useSearchParams();

	const statusOptions = getVisaStatusOptions({t});
	const searchQuery = searchParams.get('term') || '';
	const initialFilter =
		searchParams.get('filter') || RECORD_STATUS_OPTIONS.ACTIVE;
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
					revalidateApiKey={VISA_MANAGEMENT_LINKS.GET_ALL_VISAS}
					name="status"
					options={statusOptions}
					defaultSelectedValue={RECORD_STATUS_OPTIONS.ACTIVE}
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
			<Box flex={1} w={{base: '100%', lg: 'auto'}}>
				<KbProtected
					requiredPermissions={
						VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementCreate()
							.requiredPermissions
					}
					hasPermission={hasPermission}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				>
					<KbButton
						schema={getAddNewVisaButtonSchema({t})}
						onClick={onClickAddButton}
					/>
				</KbProtected>
			</Box>
		</Flex>
	);
};

export default VisaManagementHeaderButtons;
