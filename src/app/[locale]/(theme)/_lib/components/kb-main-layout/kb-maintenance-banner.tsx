'use client';

import {Text, Flex, Box} from '@mantine/core';
import {IconInfoCircleFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {useMaintenanceBanner} from '@theme/_lib/components/kb-main-layout/hooks/use-maintenance-banner';
import {ReactNode} from 'react';
import {KbButton} from '@bloovo/web-core/ui';
import {useScreen} from '@bloovo/web-core/hooks';

const KbMaintenanceBanner = (): ReactNode => {
	const t = useTranslations('settings');
	const {maintenanceMessage, isVisible, closeBanner} = useMaintenanceBanner();
	const {isXsSmallScreen} = useScreen();

	if (!isVisible) {
		return null;
	}

	return (
		<Flex
			bg="blue"
			align="center"
			gap="xs"
			data-testid="maintenance-banner"
			p="md"
			justify="space-between"
		>
			<Flex gap="xs" align="center">
				<IconInfoCircleFilled
					color="white"
					size={isXsSmallScreen ? '40px' : '20px'}
				/>
				<Text c="white">{maintenanceMessage}</Text>
			</Flex>
			<Box maw="fit-content">
				<KbButton
					schema={{
						label: t('hide'),
						variant: 'outline',
						color: 'white',
						size: 'sm'
					}}
					onClick={closeBanner}
				/>
			</Box>
		</Flex>
	);
};

export default KbMaintenanceBanner;
