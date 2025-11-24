import {Box, Center, Flex, Text, useMantineTheme} from '@mantine/core';
import React, {ReactNode} from 'react';
import {IconUser} from '@tabler/icons-react';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

const AdminUserBasicInfo = ({
	user,
	t,
	staticRowLayout = false
}: {
	user: IAdminUserData;
	t: ITranslateFunction;
	staticRowLayout?: boolean;
}): ReactNode => {
	const {full_name, job_title, email, phone_number} = user;
	const {isSmallScreen} = useScreen();
	const theme = useMantineTheme();

	return (
		<Flex
			gap="sm"
			align={
				staticRowLayout ? 'center' : {base: 'flex-start', sm: 'center'}
			}
			direction={staticRowLayout ? 'row' : {base: 'column', sm: 'row'}}
			maw={staticRowLayout ? 'auto' : {base: '50%', sm: 'auto'}}
		>
			<Center
				miw={staticRowLayout ? '70px' : {base: '50px', sm: '70px'}}
				h={staticRowLayout ? '70px' : {base: '50px', sm: '70px'}}
				bg="primary.1"
				bdrs="md"
			>
				<IconUser
					size={staticRowLayout ? 26 : isSmallScreen ? 24 : 26}
					stroke={2}
					color={theme.colors.primary[6]}
				/>
			</Center>
			<Box>
				<Box>
					<KbTruncatedText
						textSchema={{
							size: 'md',
							fw: 500,
							lh: '1.2',
							c: 'misc.5',
							maw: {base: '250', sm: '300'}
						}}
						tooltipText={full_name}
					>
						{full_name}
					</KbTruncatedText>
				</Box>

				<Flex gap="xs" lh="1.2">
					<Text lh="1.2" size="sm" c="misc.5">
						{t('job_title')}
					</Text>
					<KbTruncatedText
						textSchema={{
							size: 'sm',
							lh: '1.2',
							c: 'misc.4',
							maw: {base: '200', sm: '250'}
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
					<Text lh="1.2" size="sm" c="misc.5" w="97">
						{t('phone_number')}
					</Text>
					<KbTruncatedText
						textSchema={{
							size: 'sm',
							lh: '1.2',
							c: 'misc.4'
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

export default AdminUserBasicInfo;
