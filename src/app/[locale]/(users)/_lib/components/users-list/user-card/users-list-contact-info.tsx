import {useScreen} from '@bloovo/web-core/hooks';
import {Box, Center, Flex, Text, useMantineTheme} from '@mantine/core';
import React, {ReactNode} from 'react';
import {IconUser} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {KbTruncatedText} from '@bloovo/web-core/ui';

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
				<KbTruncatedText
					textSchema={{
						size: 'md',
						fw: 500,
						lh: '1.2',
						c: 'misc.5',
						maw: {
							base: '320',
							sm: '500',
							md: '420',
							lg: '310'
						}
					}}
					tooltipText={full_name}
				>
					{full_name}
				</KbTruncatedText>

				<Flex gap="xs" lh="1.2">
					<Text lh="1.2" size="sm" c="misc.5">
						{t('job_title')}
					</Text>
					<KbTruncatedText
						textSchema={{
							size: 'sm',
							lh: '1.2',
							c: 'misc.4',
							maw: {base: '250', sm: '400', md: '300', lg: '220'}
						}}
						tooltipText={job_title || t('not_available')}
					>
						{job_title || t('not_available')}
					</KbTruncatedText>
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
					<KbTruncatedText
						textSchema={{
							size: 'sm',
							lh: '1.2',
							c: 'misc.4',
							maw: {base: '300', sm: '400', md: '300', lg: '220'}
						}}
						tooltipText={phone_number || t('not_available')}
					>
						{phone_number || t('not_available')}
					</KbTruncatedText>
				</Flex>
			</Box>
		</Flex>
	);
};

export default UserListContactInfo;
