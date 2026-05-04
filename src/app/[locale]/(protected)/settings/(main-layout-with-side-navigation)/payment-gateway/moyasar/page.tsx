'use client';

import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {Stack} from '@mantine/core';
import {ReactNode} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {PAYMENT_GATEWAY_API_LINKS} from '@settings/_lib/constants/api';
import {IIntegrationSettings, IMoyasarIntegrationRequiredFields} from '@settings/_lib/models/integrations.interface';
import {useTranslations} from 'next-intl';
import PaymentIntegrationsMoyasarSettingsForm from '@settings/_lib/components/payment-gateway/moyasar/moyasar-settings-form';
import MoyasarSettingsFormLoading from '@settings/_lib/components/payment-gateway/moyasar/moyasar-settings-form-loading';

const PaymentGatewayMoyasarPage = (): ReactNode => {
	const t = useTranslations('payment_gateway');
	const {data: moyasarIntegrationSettings, isLoading} = useKbFetch<
		IIntegrationSettings<IMoyasarIntegrationRequiredFields>
	>({
		url: PAYMENT_GATEWAY_API_LINKS.GET_MOYASAR_SETTINGS
	});

	return isLoading ? (
		<MoyasarSettingsFormLoading />
	) : (
		<Stack gap="xs">
			<KbBackWithTitle title={t('payment_gateway_moyasar')} withBack={false} />
			<PaymentIntegrationsMoyasarSettingsForm moyasarSettings={moyasarIntegrationSettings?.required_fields} />
		</Stack>
	);
};

export default PaymentGatewayMoyasarPage;
