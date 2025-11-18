import {useScreen} from '@bloovo/web-core/hooks';
import {Box, Center, Flex, Text, useMantineTheme} from '@mantine/core';
import React, {ReactNode} from 'react';
import {IconUser} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';

const UserListContactInfo = ({user}: {user: IAdminUserData}): ReactNode => {
	const {full_name, job_title, email, phone_number} = user;
	const t = useTranslations('users_list');
	const {isSmallScreen} = useScreen();
	const theme = useMantineTheme();

	return (
		<Flex
			gap="sm"
			align={{base: 'flex-start', sm: 'center'}}
			direction={{base: 'column', sm: 'row'}}
			{...(isSmallScreen ? {maw: '50%'} : {})}
		>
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
				<Text size="md" fw={500} lh="1.2" c="misc.5">
					{full_name}
				</Text>
				<Flex gap="xs" lh="1.2">
					<Text lh="1.2" size="sm" c="misc.5">
						{t('job_title')}
					</Text>
					<Text lh="1.2" size="sm" c="misc.4">
						{job_title || t('not_available')}
					</Text>
				</Flex>
				<Flex gap="xs" lh="1.2">
					<Text lh="1.2" size="sm" c="misc.5">
						{t('email')}
					</Text>
					<Text lh="1.2" size="sm" c="misc.4">
						{email || t('not_available')}
					</Text>
				</Flex>
				<Flex gap="xs" lh="1.2">
					<Text lh="1.2" size="sm" c="misc.5">
						{t('phone_number')}
					</Text>
					<Text lh="1.2" size="sm" c="misc.4">
						{phone_number || t('not_available')}
					</Text>
				</Flex>
			</Box>
		</Flex>
	);
};

export default UserListContactInfo;
