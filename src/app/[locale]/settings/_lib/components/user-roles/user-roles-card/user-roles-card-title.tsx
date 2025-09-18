'use client';

import {Flex, Text, Tooltip} from '@mantine/core';
import {ReactNode} from 'react';
import {IUserRolesCardTitleProps} from '@settings/_lib/models/user-roles.interface';

const UserRolesCardTitle = ({name}: IUserRolesCardTitleProps): ReactNode => {
	return (
		<Flex px="lg" justify="center" align="center">
			<Tooltip label={name}>
				<Text truncate="end">{name}</Text>
			</Tooltip>
		</Flex>
	);
};

export default UserRolesCardTitle;
