import {Flex, SimpleGrid, Stack} from '@mantine/core';
import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {IMoyasarIntegrationRequiredFields} from '@settings/_lib/models/integrations.interface';
import {getPaymentGatewayMoyasarSchema} from '@settings/_lib/utils/payment-gateway-moyasar-schema';
import {useMoyasarSettingsForm} from '@settings/_lib/hooks/use-moyasar-settings-form';

const MoyasarSettingsForm = ({moyasarSettings}: {moyasarSettings?: IMoyasarIntegrationRequiredFields}): ReactNode => {
	const t = useTranslations('payment_gateway');
	const inputSchemas = getPaymentGatewayMoyasarSchema({t});
	const form = useZodForm<IMoyasarIntegrationRequiredFields>({
		inputSchema: inputSchemas,
		defaultValues: moyasarSettings || {}
	});
	const {onSubmit} = useMoyasarSettingsForm();

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack>
					<KbListPrimaryCard>
						<SimpleGrid cols={{base: 1, md: 3}}>
							{inputSchemas.map((input) => (
								<KbInputsRenderer key={input.name} inputSchema={input} />
							))}
						</SimpleGrid>
					</KbListPrimaryCard>
					<Flex justify="flex-end">
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									type: 'submit',
									label: t('submit'),
									loading: form.formState.isSubmitting
								}}
							/>
						</KbFormButtonWrapper>
					</Flex>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default MoyasarSettingsForm;
