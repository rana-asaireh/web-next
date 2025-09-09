'use client';

import {Alert, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {TESTING_MODE_BANNER_HEIGHT} from '@theme/_lib/constants/theme.constant';
import {ReactNode} from 'react';

const TestingModeBanner = (): ReactNode => {
	const t = useTranslations('settings');

	return (
		<Alert
			variant="filled"
			color="blue"
			radius="0"
			h={TESTING_MODE_BANNER_HEIGHT}
			p="0"
			display="flex"
			style={{justifyContent: 'center', alignItems: 'center'}}
			data-testid="testing-mode-banner"
		>
			<Text ta="center" fz="md">
				{t('header_banner_message')}
			</Text>
		</Alert>
	);
};

export default TestingModeBanner;
