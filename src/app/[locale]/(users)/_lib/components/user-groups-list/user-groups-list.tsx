import React from 'react';
import {useSearchParams} from 'next/navigation';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbButton} from '@bloovo/web-core/ui';
import {IconCirclePlusFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {Box, Flex, SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import useUserGroupsList from '@users/_lib/hooks/use-user-groups-list';
import {USER_GROUPS_APIS} from '@users/_lib/constants/apis';
import {IUserGroup} from '@users/_lib/models/user-group.interface';
import {UserGroupItem} from './user-group-item';
import {UserGroupModal} from './user-group-modal';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {USER_GROUPS_PERMISSIONS} from '@settings/_lib/permissions/settings.user-groups.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import KbPrimaryListLoading from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-loading';

const UserGroupsList = (): React.ReactNode => {
	const t = useTranslations();
	const searchParams = useSearchParams();
	const {userFullData} = useCurrentUserContext();
	const searchParamsUrl = Object.fromEntries(searchParams?.entries());
	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParamsUrl
	});

	const {
		userGroups,
		isLoadingUserGroups,
		modalState,
		openCreateModal,
		openEditModal,
		closeModal
	} = useUserGroupsList({
		queryString
	});

	if (isLoadingUserGroups) {
		return <KbPrimaryListLoading numberOfRightActions={2} />;
	}

	const headerSecondaryChildren = (
		<Flex gap="sm" direction={{base: 'column', sm: 'row'}} w="100%">
			<Box w={{base: '100%', sm: '50%', lg: 'auto'}}>
				<DropdownStatusSearch
					revalidateApiKey={USER_GROUPS_APIS.GET_USER_GROUPS({})}
				/>
			</Box>
			<KbProtected
				{...USER_GROUPS_PERMISSIONS.canCreateUserGroup({
					user: userFullData as IUserFullData
				})}
			>
				<Box w={{base: '100%', sm: '50%', lg: 'auto'}}>
					<KbButton
						schema={{
							leftSection: <IconCirclePlusFilled size={16} />,
							variant: 'filled',
							size: 'lg',
							label: t('settings.create_new')
						}}
						onClick={openCreateModal}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={headerSecondaryChildren}
			page={userGroups?.page}
			pages={userGroups?.totalPages}
			isLoading={isLoadingUserGroups}
			totalDocs={userGroups?.totalDocs}
		>
			<UserGroupModal
				modalState={modalState}
				onClose={closeModal}
				queryString={queryString}
			/>
			{/* Render user groups list in 2-column grid */}
			<SimpleGrid cols={{base: 1, sm: 2}} spacing="sm">
				{userGroups?.docs.map((userGroup: IUserGroup) => (
					<UserGroupItem
						key={userGroup._id}
						userGroup={userGroup}
						queryString={queryString}
						onEditClick={openEditModal}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default UserGroupsList;
