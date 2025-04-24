import React from 'react';
import {IconSquareCheck} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {Stack, ThemeIcon} from '@mantine/core';
import InfoBroadcastBody from '@jobs/_lib/components/job-card/info-broadcast/info-broadcast-body';

const InfoBroadcast: React.FC<{onSubmitClick: () => void}> = ({
	onSubmitClick
}) => {
	return (
		<Stack align="center" justify="center" gap="lg" p="lg">
			<ThemeIcon
				color={LAYOUT_COLORS.SUCCESS_COLOR}
				size={70}
				variant="subtle"
			>
				<IconSquareCheck size={70} stroke={1} />
			</ThemeIcon>
			<InfoBroadcastBody onSubmitClick={onSubmitClick} />
		</Stack>
	);
};

export default InfoBroadcast;
