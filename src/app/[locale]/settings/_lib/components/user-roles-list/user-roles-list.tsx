'use client';

import {Grid, Text} from '@mantine/core';
import {ReactNode} from 'react';
import UserRolesCard from '../user-roles-card/user-roles-card';
import {IUserRolesItemGetModel} from '@settings/_lib/models/user-roles.interface';

interface IUserRolesListProps {
	roles: IUserRolesItemGetModel[];
	onClickDelete: (role: IUserRolesItemGetModel) => void;
	onClickRestore: (role: IUserRolesItemGetModel) => void;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
}

const UserRolesList = (props: IUserRolesListProps): ReactNode => {
	const {roles, onClickDelete, onClickRestore, onClickEdit} = props;
	if (roles?.length === 0) {
		return <Text>No roles found.</Text>;
	}

	return (
		<Grid>
			{roles?.map((role) => (
				<Grid.Col key={role._id} span={{base: 12, md: 6, lg: 4, xl: 3}}>
					<UserRolesCard
						role={role}
						onClickDelete={onClickDelete}
						onClickRestore={onClickRestore}
						onClickEdit={onClickEdit}
					/>
				</Grid.Col>
			))}
		</Grid>
	);
};

export default UserRolesList;
