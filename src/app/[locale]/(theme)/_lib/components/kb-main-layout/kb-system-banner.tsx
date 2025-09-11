'use client';

import {Alert, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {BANNER_HEIGHT} from '@theme/_lib/constants/theme.constant';
import {ReactNode} from 'react';

const KbSystemBanner = ({
	remainingDays
}: {
	remainingDays?: number;
}): ReactNode => {
	const t = useTranslations('settings');

	const color = remainingDays ? 'yellow.6' : 'blue';
	const message = remainingDays
		? t('system_expiration_date_msg', {days: remainingDays})
		: t('header_banner_message');

	const fontSize = remainingDays ? 'sm' : 'md';

	return (
		<Alert
			variant="filled"
			color={color}
			radius="0"
			h={BANNER_HEIGHT}
			p="0"
			display="flex"
			style={{justifyContent: 'center', alignItems: 'center'}}
			data-testid="testing-mode-banner"
		>
			<Text ta="center" fz={fontSize}>
				{message}
			</Text>
		</Alert>
	);
};

export default KbSystemBanner;
