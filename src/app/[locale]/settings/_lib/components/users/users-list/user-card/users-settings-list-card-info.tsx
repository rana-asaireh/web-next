import {useScreen} from '@bloovo/web-core/hooks';
import {Box, Center, Flex, Text, useMantineTheme} from '@mantine/core';
import React, {ReactNode} from 'react';
import {IconUser} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ISettingsUser} from '@settings/_lib/models/settings.users.interface';

const UsersSettingsListCardInfo = ({
	user
}: {
	user: ISettingsUser;
}): ReactNode => {
	const {full_name, job_title, email, phone_number} = user;
	const t = useTranslations('settings_users_list');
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
					{full_name}
				</Text>
				<Text size="sm" h="18">
					{t('job_title', {
						jobTitle: job_title || t('not_available')
					})}
				</Text>
				<Text size="sm" h="18">
					{t('email', {email: email || t('not_available')})}
				</Text>
				<Text size="sm" h="18">
					{t('phone_number', {
						phoneNumber: phone_number || t('not_available')
					})}
				</Text>
			</Box>
		</Flex>
	);
};

export default UsersSettingsListCardInfo;
