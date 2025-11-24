import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {Box, Flex} from '@mantine/core';
import {USERS_GROUP_APIS} from '@users/_lib/constants/apis';
import {USERS_GROUP_PERMISSIONS} from '@settings/_lib/permissions/settings.users-group.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {ReactNode} from 'react';

export const UsersGroupHeaderSecondaryChildren = ({
	openCreateModal
}: {
	openCreateModal: () => void;
}): ReactNode => {
	const t = useTranslations('settings');
	const {userFullData} = useCurrentUserContext();

	return (
		<Flex gap="sm" direction={{base: 'column', sm: 'row'}} w="100%">
			<Box w={{base: '100%', sm: '50%', lg: 'auto'}}>
				<DropdownStatusSearch
					name="status"
					revalidateApiKey={USERS_GROUP_APIS.GET_USERS_GROUP({})}
				/>
			</Box>
			<KbProtected
				{...USERS_GROUP_PERMISSIONS.canCreateUserGroup({
					user: userFullData as IUserFullData
				})}
			>
				<Box w={{base: '100%', sm: '50%', lg: 'auto'}}>
					<KbButton
						schema={{
							leftSection: <IconPlus size={16} />,
							variant: 'filled',
							size: 'lg',
							label: t('create_new')
						}}
						onClick={openCreateModal}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
