import React from 'react';
import {useSearchParams} from 'next/navigation';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IUserGroup} from '@users/_lib/models/users-group.interface';
import {UserGroupItem} from './users-group-item';
import {UserGroupModal} from './users-group-modal';
import useUsersGroupList from '@/app/[locale]/(users)/_lib/components/users-group/hooks/use-users-group-list';
import {UsersGroupHeaderSecondaryChildren} from './users-group-header-secoundary-children';

const UsersGroupList = (): React.ReactNode => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.set('page', '1');
	const queryString = params.toString();
	const {
		usersGroupList,
		isLoadingUsersGroup,
		modalState,
		openCreateModal,
		openEditModal,
		closeModal
	} = useUsersGroupList({
		queryString
	});

	const {
		page,
		totalPages,
		totalDocs,
		docs: usersGroupDocs = []
	} = usersGroupList || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={
				<UsersGroupHeaderSecondaryChildren
					openCreateModal={openCreateModal}
				/>
			}
			page={page}
			pages={totalPages}
			isLoading={isLoadingUsersGroup}
			totalDocs={totalDocs}
			numberOfRightActions={2}
		>
			<UserGroupModal
				modalState={modalState}
				onClose={closeModal}
				queryString={queryString}
			/>
			{/* Render user groups list in 2-column grid */}
			<SimpleGrid cols={{base: 1, sm: 2}} spacing="sm">
				{usersGroupDocs.map((userGroup: IUserGroup) => (
					<UserGroupItem
						key={userGroup._id}
						userGroup={userGroup}
						queryString={queryString}
						onEditClick={() => openEditModal({item: userGroup})}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default UsersGroupList;
