import {
	Button,
	Flex,
	Grid,
	Group,
	Stack,
	Text,
	ThemeIcon,
	Tooltip
} from '@mantine/core';
import {
	EAccessRequestStatus,
	IAdminAccessRequestsCardProps
} from '@settings/_lib/models/admin-access-requests.interface';
import {KbDatePreview} from '@bloovo/web-core/ui';
import {IconUserShield} from '@tabler/icons-react';
import React, {ReactElement} from 'react';
import {useTranslations} from 'next-intl';
import {KbPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {statusColors} from '@/app/[locale]/settings/_lib/constants/status-colors';

export const AdminAccessRequestsCard = ({
	item,
	canUpdateStatus,
	handleUpdateStatusClick
}: IAdminAccessRequestsCardProps): ReactElement => {
	const {admin, status, created_at, _id} = item || {};
	const {email, full_name} = admin || {};
	const {status: accessStatus, reason} = status || {};
	const t = useTranslations('access_requests');

	return (
		<>
			<Grid.Col key={_id} span={{base: 12, md: 6}}>
				<KbPrimaryCard>
					<Flex justify="space-between" align="center" wrap="wrap">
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
								<Text fw={500}>
									{full_name} - {email}
								</Text>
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
									<Text
										variant="gradient"
										gradient={{
											from: statusColors[
												item?.status?.status
											],
											to: statusColors[
												item?.status?.status
											],
											deg: 0
										}}
										fw={500}
									>
										{t(accessStatus)}
									</Text>
								</Tooltip>
							) : (
								canUpdateStatus &&
								accessStatus ===
									EAccessRequestStatus.PENDING && (
									<Flex gap="sm">
										<Button
											size="md"
											variant="outline"
											color="red"
											onClick={() =>
												handleUpdateStatusClick(
													EAccessRequestStatus.REJECTED,
													item
												)
											}
										>
											{t('reject')}
										</Button>
										<Button
											size="md"
											variant="outline"
											color="green"
											onClick={() =>
												handleUpdateStatusClick(
													EAccessRequestStatus.ACCEPTED,
													item
												)
											}
										>
											{t('accept')}
										</Button>
									</Flex>
								)
							)}
						</Group>
					</Flex>
				</KbPrimaryCard>
			</Grid.Col>
		</>
	);
};
