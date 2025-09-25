import {Box, Flex, Grid, Group, Text, ThemeIcon, Tooltip} from '@mantine/core';
import {IAdminAccessRequestsCardProps} from '@settings/_lib/models/admin-access-requests.interface';
import {KbDatePreview} from '@bloovo/web-core/ui';
import {IconUserShield} from '@tabler/icons-react';
import React, {ReactElement} from 'react';
import {useTranslations} from 'next-intl';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {AdminAccessRequestsCardAction} from '@settings/_lib/components/access-requests/admin-access-requests-card-action';

export const AdminAccessRequestsCard = ({
	item,
	handleUpdateStatusClick
}: IAdminAccessRequestsCardProps): ReactElement => {
	const {admin, created_at, _id} = item || {};
	const {email, full_name} = admin || {};
	const fullNameAndEmail = `${full_name} - ${email}`;
	const t = useTranslations('access_requests');

	return (
		<Grid.Col key={_id} span={{base: 12, lg: 6}} mih={'100%'}>
			<KbListPrimaryCard>
				<Flex
					justify={'space-between'}
					wrap={'nowrap'}
					align={'start'}
					w={'100%'}
					gap="md"
					h={'100%'}
				>
					<Flex
						wrap={'nowrap'}
						h={'100%'}
						style={{flex: '1', minWidth: 0}}
						gap="sm"
					>
						<ThemeIcon
							color="var(--mantine-color-primary-5)"
							size={40}
							variant={'light'}
							style={{flexShrink: 0}}
						>
							<IconUserShield
								stroke={1.5}
								color="var(--mantine-color-primary-5)"
							/>
						</ThemeIcon>
						<Flex
							gap={0}
							direction={'column'}
							style={{flex: '1', minWidth: 0}}
						>
							<Tooltip label={fullNameAndEmail || ''}>
								<Text fw={500} truncate={true} lineClamp={1}>
									{fullNameAndEmail}
								</Text>
							</Tooltip>
							<Group gap={2}>
								<Text size="sm" c="misc.4" span>
									{t('created_on')}
								</Text>
								<KbDatePreview
									date={created_at}
									textColor="misc.4"
								/>
							</Group>
						</Flex>
					</Flex>

					<Box style={{flexShrink: 0}}>
						<AdminAccessRequestsCardAction
							item={item}
							handleUpdateStatusClick={handleUpdateStatusClick}
						/>
					</Box>
				</Flex>
			</KbListPrimaryCard>
		</Grid.Col>
	);
};
