'use client';

import {Flex, Text, Tooltip} from '@mantine/core';
import {ReactNode} from 'react';
import {IUserRolesCardTitleProps} from '@settings/_lib/models/user-roles.interface';

const UserRolesCardTitle = ({
	name,
	fixed
}: IUserRolesCardTitleProps): ReactNode => {
	const truncatedText = name.length > 20 ? name.slice(0, 20) + '...' : name;

	return (
		<Flex mb={fixed ? '16' : '0'} justify="center" align="center">
			<Tooltip label={name}>
				<Text truncate>{truncatedText}</Text>
			</Tooltip>
		</Flex>
	);
};

export default UserRolesCardTitle;
