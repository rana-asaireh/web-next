'use client';

import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';

import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {IUserRolesHeaderProps} from '@settings/_lib/models/user-roles.interface';
import {ROLES_PERMISSIONS} from '@/app/[locale]/settings/_lib/permissions/settings.roles.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import DropdownStatusSearch from '@/app/[locale]/(theme)/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconCirclePlusFilled} from '@tabler/icons-react';

const UserRolesHeaderButtons = ({
	onClickAddButton,
	isPending
}: IUserRolesHeaderProps): React.ReactNode => {
	const t = useTranslations('user_roles_settings');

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
				/>
			</Box>
			<KbProtected
				requiredPermissions={
					ROLES_PERMISSIONS.canViewUserRolesCreatePage()
						.requiredPermissions
				}
			>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('add_new_button'),
							fullWidth: true,
							leftSection: (
								<IconCirclePlusFilled size={20} stroke={2} />
							),
							size: 'lg',
							disabled: isPending
						}}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default UserRolesHeaderButtons;
