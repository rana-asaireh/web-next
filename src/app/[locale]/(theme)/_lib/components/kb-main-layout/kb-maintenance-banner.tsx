'use client';

import {Text, Flex, Container} from '@mantine/core';
import {IconInfoCircleFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {useMaintenanceBanner} from '@theme/_lib/components/kb-main-layout/hooks/use-maintenance-banner';
import {ReactNode} from 'react';
import {KbButton} from '@bloovo/web-core/ui';

const KbMaintenanceBanner = (): ReactNode => {
	const t = useTranslations('settings');
	const {maintenanceMessage, isVisible, closeBanner} = useMaintenanceBanner();

	if (!isVisible) {
		return null;
	}

	return (
		<Flex bg="blue" align="center" data-testid="maintenance-banner">
			<Container fluid w="100%" p="md">
				<Flex w="100%" justify={'space-between'} align="center">
					<Flex gap="xs">
						<IconInfoCircleFilled color="white" size={20} />
						<Text c="white">{maintenanceMessage}</Text>
					</Flex>
					<KbButton
						schema={{
							label: t('hide'),
							fullWidth: false,
							variant: 'outline',
							color: 'white'
						}}
						onClick={closeBanner}
					/>
				</Flex>
			</Container>
		</Flex>
	);
};

export default KbMaintenanceBanner;
