import {Box, Center, Flex, Text, useMantineTheme} from '@mantine/core';
import React, {ReactNode} from 'react';
import {IconUser} from '@tabler/icons-react';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

const AdminUserBasicInfo = ({user, t}: {user: IAdminUserData; t: ITranslateFunction}): ReactNode => {
	const {full_name, job_title, email, phone_number} = user;
	const {isSmallScreen} = useScreen();
	const theme = useMantineTheme();

	return (
		<Flex gap="sm" align={{base: 'flex-start', sm: 'center'}} direction={{base: 'column', sm: 'row'}}>
			<Center miw={{base: '50px', sm: '70px'}} h={{base: '50px', sm: '70px'}} bg="primary.1" bdrs="md">
				<IconUser size={isSmallScreen ? 24 : 26} stroke={2} color={theme.colors.primary[6]} />
			</Center>
			<Box>
				<Box>
					<KbTruncatedText
						textSchema={{
							size: 'md',
							fw: 500,
							lh: '1.2',
							c: 'misc.5',
							maw: '250'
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
							maw: '200'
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
					<Text lh="1.2" size="sm" c="misc.4" maw="200">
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
							maw: '200'
						}}
						tooltipText={phone_number || t('not_available')}
						tooltipSchema={{
							dir: 'ltr'
						}}
					>
						<Text dir="ltr">{phone_number || t('not_available')}</Text>
					</KbTruncatedText>
				</Flex>
			</Box>
		</Flex>
	);
};

export default AdminUserBasicInfo;
