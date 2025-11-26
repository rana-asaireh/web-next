import React, {ReactNode} from 'react';
import {Card, Flex, Paper, ScrollArea, Title} from '@mantine/core';
import Image from 'next/image';
import {useTranslations} from 'next-intl';
import classes from './styles/jobseeker-registration-completed.module.css';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {GOOGLE_APP_LINK, IOS_APP_LINK} from '@bloovo/web-core/constants';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const JobseekerRegistrationCompleted = (): ReactNode => {
	const t = useTranslations('auth');

	return (
		<Flex justify="center" align="center" h="85%">
			<Card withBorder={true} w={1041} mah={600}>
				<ScrollArea>
					<Flex
						direction="column"
						justify="center"
						align="center"
						p="xl"
					>
						<Title order={3} textWrap="balance" ta="center">
							{t('get_the_jobbit_app')}
						</Title>
						<Title order={3} textWrap="balance" ta="center">
							{t('scan_the_qr_code_to_get_the_app')}
						</Title>
						<Paper withBorder={true} p="md" mt="lg">
							<Image
								src={getStreamableFileUrl({
									id: '67ab590ebd161e71a56afdae',
									isServerSide: true
								})}
								width={167}
								height={167}
								alt="Jobbit QR code"
							></Image>
						</Paper>
						<Flex
							justify="center"
							align="center"
							mt="lg"
							gap="md"
							wrap="wrap"
						>
							<KbLink href={IOS_APP_LINK}>
								<Image
									src={getStreamableFileUrl({
										id: 'cf3e01b05bb2e16fd1c08b8a',
										isServerSide: true
									})}
									className={classes.AppIcon}
									alt="JOBBIT appstore link"
									width={196}
									height={67.36}
								></Image>
							</KbLink>
							<KbLink href={GOOGLE_APP_LINK}>
								<Image
									src={getStreamableFileUrl({
										id: '7cce7df0f680387e1468110d',
										isServerSide: true
									})}
									className={classes.AppIcon}
									alt="JOBBIT playstore link"
									width={196}
									height={67.36}
								></Image>
							</KbLink>
						</Flex>
					</Flex>
				</ScrollArea>
			</Card>
		</Flex>
	);
};

export default JobseekerRegistrationCompleted;
