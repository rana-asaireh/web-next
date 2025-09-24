import {
	Flex,
	Grid,
	Group,
	Stack,
	Text,
	ThemeIcon,
	Tooltip,
	Typography
} from '@mantine/core';
import {
	EAccessRequestStatus,
	IAdminAccessRequestsCardProps
} from '@settings/_lib/models/admin-access-requests.interface';
import {KbButton, KbDatePreview} from '@bloovo/web-core/ui';
import {IconUserShield} from '@tabler/icons-react';
import React, {ReactElement} from 'react';
import {useTranslations} from 'next-intl';
import {statusColors} from '@/app/[locale]/settings/_lib/constants/status-colors';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

export const AdminAccessRequestsCard = ({
	item,
	canUpdateStatus,
	handleUpdateStatusClick
}: IAdminAccessRequestsCardProps): ReactElement => {
	const {admin, status, created_at, _id} = item || {};
	const {email, full_name} = admin || {};
	const {status: accessStatus, reason} = status || {};
	const fullNameAndEmail = `${full_name} - ${email}`;
	const t = useTranslations('access_requests');

	return (
		<Grid.Col key={_id} span={{base: 12, md: 6}} h={'100%'}>
			<KbListPrimaryCard>
				<Flex justify="space-between" align="center" h={'100%'}>
					<Group gap="sm">
						<ThemeIcon
							color="var(--mantine-color-primary-5)"
							size={40}
							variant={'light'}
						>
							<IconUserShield
								stroke={1.5}
								color="var(--mantine-color-primary-5)"
							/>
						</ThemeIcon>
						<Stack gap={0}>
							<Text fw={500}>{fullNameAndEmail}</Text>
							<Group gap={2}>
								<Text size="sm">{t('created_on')}</Text>
								<KbDatePreview
									date={created_at}
									textColor="#2e2e2e"
								/>
							</Group>
						</Stack>
					</Group>
					<Group gap="xs">
						{accessStatus !== EAccessRequestStatus.PENDING ? (
							<Tooltip label={reason || ''}>
								<Typography
									c={statusColors[item?.status?.status]}
									fw={500}
								>
									{t(accessStatus)}
								</Typography>
							</Tooltip>
						) : (
							canUpdateStatus &&
							accessStatus === EAccessRequestStatus.PENDING && (
								<Flex gap="sm">
									<KbButton
										schema={{
											label: t('reject'),
											variant: 'outline',
											color: 'red',
											size: 'md'
										}}
										onClick={() =>
											handleUpdateStatusClick(
												EAccessRequestStatus.REJECTED,
												item
											)
										}
									/>
									<KbButton
										schema={{
											label: t('accept'),
											variant: 'outline',
											color: 'red',
											size: 'md'
										}}
										onClick={() =>
											handleUpdateStatusClick(
												EAccessRequestStatus.ACCEPTED,
												item
											)
										}
									/>
								</Flex>
							)
						)}
					</Group>
				</Flex>
			</KbListPrimaryCard>
		</Grid.Col>
	);
};
