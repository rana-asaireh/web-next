import {useScreen} from '@bloovo/web-core/hooks';
import {Box, Center, Flex, Text, useMantineTheme} from '@mantine/core';
import React, {ReactNode} from 'react';
import {IconUser} from '@tabler/icons-react';

const UsersSettingsListCardInfo = ({
	fullName,
	jobTitle,
	email,
	phoneNumber
}: {
	fullName: string;
	jobTitle?: string;
	email?: string;
	phoneNumber?: string;
}): ReactNode => {
	const {isSmallScreen} = useScreen();
	const theme = useMantineTheme();

	return (
		<Flex gap="sm" align="center">
			<Center
				w={isSmallScreen ? '50px' : '70px'}
				h={isSmallScreen ? '50px' : '70px'}
				bg="primary.1"
				bdrs="md"
			>
				<IconUser
					size={isSmallScreen ? 24 : 26}
					stroke={2}
					color={theme.colors.primary[6]}
				/>
			</Center>
			<Box>
				<Text size="md" fw={500} h="18">
					{fullName}
				</Text>
				<Text size="sm" h="18">
					Job Title: {jobTitle}
				</Text>
				<Text size="sm" h="18">
					Email: {email}
				</Text>
				<Text size="sm" h="18">
					Phone Number: {phoneNumber}
				</Text>
			</Box>
		</Flex>
	);
};

export default UsersSettingsListCardInfo;
