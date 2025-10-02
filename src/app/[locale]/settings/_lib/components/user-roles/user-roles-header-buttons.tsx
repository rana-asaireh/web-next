'use client';

import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {RECORD_STATUS_OPTIONS} from '@settings/_lib/constants/record-status.constants';
import {getAddNewRoleButtonSchema} from '@settings/_lib/utils/user-roles-schema';
import {useTranslations} from 'next-intl';

import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {IUserRolesHeaderProps} from '@settings/_lib/models/user-roles.interface';
import {getStatusOptions} from '@settings/_lib/constants/record-status.constants';
import {ROLES_PERMISSIONS} from '@settings/_lib/permissions/roles.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import DropdownStatusSearch from '@/app/[locale]/(theme)/_lib/components/dropdown-status-search/dropdown-status-search';

const UserRolesHeaderButtons = ({
	onClickAddButton
}: IUserRolesHeaderProps): React.ReactNode => {
	const t = useTranslations('user_roles_settings');

	const statusOptions = getStatusOptions({t});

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
					revalidateApiKey={ROLES_LINKS.GET_ALL_ROLES}
					name="status"
					options={statusOptions}
					defaultSelectedValue={RECORD_STATUS_OPTIONS.ACTIVE}
				/>
			</Box>
			<Box flex={1} w={{base: '100%', lg: 'auto'}}>
				<KbProtected
					requiredPermissions={
						ROLES_PERMISSIONS.canViewUserRolesCreatePage()
							.requiredPermissions
					}
				>
					<KbButton
						schema={getAddNewRoleButtonSchema({t})}
						onClick={onClickAddButton}
					/>
				</KbProtected>
			</Box>
		</Flex>
	);
};

export default UserRolesHeaderButtons;
