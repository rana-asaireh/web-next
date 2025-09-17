'use client';

import {Grid, GridCol} from '@mantine/core';
import {ReactNode} from 'react';
import UserRolesCard from '../user-roles-card/user-roles-card';
import {IUserRolesListProps} from '@settings/_lib/models/user-roles.interface';
import UserRolesListLoading from '../user-roles-list-loading/user-roles-list-loading';

const UserRolesList = (props: IUserRolesListProps): ReactNode => {
	const {
		userRolesListData,
		onClickDelete,
		onClickRestore,
		onClickEdit,
		isLoading
	} = props;
	const {docs: roles} = userRolesListData || {
		docs: [],
		totalPages: 0,
		page: 1,
		totalDocs: 0
	};
	if (isLoading) {
		return <UserRolesListLoading />;
	}

	return (
		<Grid>
			{roles?.map((role) => (
				<GridCol
					key={role._id}
					span={{base: 12, sm: 6, md: 4, lg: 4, xl: 3}}
				>
					<UserRolesCard
						role={role}
						onClickDelete={onClickDelete}
						onClickRestore={onClickRestore}
						onClickEdit={onClickEdit}
					/>
				</GridCol>
			))}
		</Grid>
	);
};

export default UserRolesList;
