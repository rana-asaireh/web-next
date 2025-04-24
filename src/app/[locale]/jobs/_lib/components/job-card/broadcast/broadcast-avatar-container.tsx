import React from 'react';
import {Stack, Text, Title} from '@mantine/core';
import classes from '@jobs/_lib/components/job-card/broadcast/style/broadcast.module.css';
import JbAvatarGroup from '@core/ui/components/jb-avatar-group/jb-avatar-group';
import {avatars} from '@jobs/_lib/utils/broadcast-schema';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const BroadcastAvatarContainer = (): React.ReactNode => {
	const t = useTranslations('jobs');

	return (
		<Stack
			align="center"
			justify="center"
			gap={0}
			p="md"
			className={classes.broadcastAvatarContainer}
		>
			<JbAvatarGroup avatars={avatars} numberOfAvatars={15} />

			<Stack align="center" justify="center" gap={0} p="xs">
				<Title order={5} c="var(--mantine-primary-color-filled)">
					3,200
				</Title>
				<Text c={LAYOUT_COLORS.HEADING} size="xs">
					{t('total_people_available_as_per_your_request')}
				</Text>
			</Stack>
		</Stack>
	);
};

export default BroadcastAvatarContainer;
