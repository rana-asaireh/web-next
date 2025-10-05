'use client';

import {Flex, Text} from '@mantine/core';
import {ReactNode} from 'react';
import {IUserRolesCardTitleProps} from '@settings/_lib/models/user-roles.interface';
import {KbTruncatedText} from '@bloovo/web-core/ui';

const UserRolesCardTitle = ({name}: IUserRolesCardTitleProps): ReactNode => {
	return (
		<Flex justify="center" align="center">
			<KbTruncatedText tooltipText={name}>
				<Text>{name}</Text>
			</KbTruncatedText>
		</Flex>
	);
};

export default UserRolesCardTitle;
