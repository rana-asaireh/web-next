import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, SimpleGrid, Skeleton, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const MoyasarSettingsFormLoading = (): ReactNode => {
	const t = useTranslations('payment_gateway');

	return (
		<Stack gap="xs">
			<KbBackWithTitle title={t('payment_gateway_moyasar')} withBack={false} />
			<KbListPrimaryCard>
				<SimpleGrid cols={{base: 1, md: 3}}>
					{Array.from({length: 3}).map((_, index) => (
						<Stack key={`moyasar-form-loading-${index}`} gap="xs">
							<Skeleton w="40%" height={20} />
							<Skeleton height={40} />
						</Stack>
					))}
				</SimpleGrid>
			</KbListPrimaryCard>
			<Flex justify="flex-end">
				<KbFormButtonWrapper>
					<Skeleton height={40} />
				</KbFormButtonWrapper>
			</Flex>
		</Stack>
	);
};

export default MoyasarSettingsFormLoading;
