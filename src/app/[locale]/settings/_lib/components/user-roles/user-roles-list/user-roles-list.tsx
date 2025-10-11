'use client';

import {SimpleGrid} from '@mantine/core';
import {ReactNode} from 'react';
import UserRolesCard from '../user-roles-card/user-roles-card';
import {IUserRolesListProps} from '@settings/_lib/models/user-roles.interface';

const UserRolesList = (props: IUserRolesListProps): ReactNode => {
	const {userRolesListData, onClickEdit, isPending} = props;
	const {docs: roles} = userRolesListData || {
		docs: [],
		totalPages: 0,
		page: 1,
		totalDocs: 0
	};

	return (
		<SimpleGrid cols={{base: 1, sm: 2, md: 3, xl: 4}} spacing="sm">
			{roles?.map((role) => (
				<UserRolesCard
					role={role}
					onClickEdit={onClickEdit}
					isPending={isPending}
					key={role._id}
				/>
			))}
		</SimpleGrid>
	);
};

export default UserRolesList;
