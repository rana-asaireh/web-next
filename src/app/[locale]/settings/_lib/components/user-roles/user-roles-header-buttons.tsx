'use client';

import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {RECORD_STATUS_OPTIONS} from '@settings/_lib/constants/record-status.constants';
import {getAddNewRoleButtonSchema} from '@settings/_lib/utils/user-roles-schema';
import {useTranslations} from 'next-intl';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';

import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {IUserRolesHeaderProps} from '@settings/_lib/models/user-roles.interface';
import {getStatusOptions} from '@settings/_lib/constants/record-status.constants';
import {ROLES_PERMISSIONS} from '@settings/_lib/permissions/roles.permissions';
import useLoggedInUserPermissions from '@/app/[locale]/(users)/_lib/hooks/use-logged-in-user-permissions';
import {KbProtected} from '@bloovo/web-core/ui';

const UserRolesHeaderButtons = ({
	onClickAddButton
}: IUserRolesHeaderProps): React.ReactNode => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const t = useTranslations('user_roles_settings');
	const tCore = useTranslations('core');

	const statusOptions = getStatusOptions({t: tCore});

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
					requiredPermissions={ROLES_PERMISSIONS.ROLES_CREATE()}
					hasPermission={hasPermission}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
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
