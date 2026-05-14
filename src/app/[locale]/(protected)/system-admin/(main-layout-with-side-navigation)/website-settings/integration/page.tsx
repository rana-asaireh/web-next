'use client';

import {ReactNode, useState} from 'react';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {IconRefresh} from '@tabler/icons-react';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Card, Divider, Grid, Group, Stack, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useIntegrationSettingsForm} from '@system-admin/_lib/hooks/website-settings/use-integration-settings-form';
import {
	getCurrencyExchangeSchema,
	getGoogleMeetSchema,
	getGroqSchema,
	getInviewsSchema,
	getLinkedinSchema,
	getMicrosoftSchema,
	getMsTeamsSchema,
	getPowerBiSchema,
	getShlSchema,
	getWebexSchema,
	getZoomSchema
} from '@system-admin/_lib/utils/integration-settings';

const IntegrationPage = (): ReactNode => {
	const t = useTranslations('website_settings');
	const {
		methods,
		loading,
		error,
		handleUpdateIntegrationSettings,
		regeneratePowerBiApiKey,
		isRegeneratingPowerBiKey,
		powerBiEnabled,
		msTeamsFieldSchemas,
		powerBiFieldSchemas,
		zoomFieldSchemas,
		googleMeetFieldSchemas,
		microsoftFieldSchemas,
		inviewsFieldSchemas,
		shlFieldSchemas,
		webexFieldSchemas,
		linkedinFieldSchemas,
		currencyExchangeFieldSchemas
	} = useIntegrationSettingsForm();
	const [powerBiConfirmOpen, setPowerBiConfirmOpen] = useState(false);
	const msTeamsSchema = getMsTeamsSchema({t});
	const powerBiSchema = getPowerBiSchema({t});
	const zoomSchema = getZoomSchema({t});
	const googleMeetSchema = getGoogleMeetSchema({t});
	const microsoftSchema = getMicrosoftSchema({t});
	const inviewsSchema = getInviewsSchema({t});
	const shlSchema = getShlSchema({t});
	const webexSchema = getWebexSchema({t});
	const linkedinSchema = getLinkedinSchema({t});
	const groqSchema = getGroqSchema({t});
	const currencyExchangeSchema = getCurrencyExchangeSchema({t});

	const handleConfirmRegeneratePowerBi = async (): Promise<void> => {
		try {
			await regeneratePowerBiApiKey();
			setPowerBiConfirmOpen(false);
		} catch {
			// Error surfaced via form hook; keep modal open for retry
		}
	};

	return (
		<Stack>
			<KbBackWithTitle title={t('integration')} />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(handleUpdateIntegrationSettings, handleFormErrors)}>
						<Stack gap="md">
							<Text fw={700}>{t('microsoft_teams_title')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={msTeamsSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{msTeamsFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('power_bi')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={powerBiSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{powerBiFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
								<Grid.Col span={{base: 12, sm: 'auto'}}>
									<Group align="flex-end" h="100%">
										<KbButton
											schema={{
												label: t('api_key_generated'),
												type: 'button',
												size: 'lg',
												leftSection: <IconRefresh size={16} stroke={2} />,
												loading: isRegeneratingPowerBiKey,
												fullWidth: false,
												disabled: !powerBiEnabled
											}}
											onClick={() => {
												if (!powerBiEnabled) return;
												setPowerBiConfirmOpen(true);
											}}
										/>
									</Group>
								</Grid.Col>
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('zoom')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={zoomSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{zoomFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('google_meet')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={googleMeetSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{googleMeetFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('microsoft_title')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={microsoftSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{microsoftFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('inviews_title')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={inviewsSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{inviewsFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('shl_title')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={shlSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{shlFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('webex')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={webexSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{webexFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('linkedin')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={linkedinSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{linkedinFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('groq_ai_cv_parser')}</Text>
							<Grid>
								{groqSchema.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('currency_exchange_settings')}</Text>
							<Grid>
								<Grid.Col span={12}>
									<KbInputsRenderer inputSchema={currencyExchangeSchema[0]} />
								</Grid.Col>
							</Grid>
							<Grid>
								{currencyExchangeFieldSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							{error?.message && <KbBlockquoteMessage>{error.message}</KbBlockquoteMessage>}
						</Stack>
						<Group justify="flex-end" mt="lg">
							<KbButton
								schema={{
									label: t('update'),
									type: 'submit',
									fullWidth: false,
									loading
								}}
							/>
						</Group>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
			<KbModal
				opened={powerBiConfirmOpen}
				onCloseModal={() => setPowerBiConfirmOpen(false)}
				onSubmitClick={handleConfirmRegeneratePowerBi}
				isModalFooterDisabled={isRegeneratingPowerBiKey}
				modalSchema={{
					title: t('confirmation'),
					submitLabel: t('submit'),
					closeLabel: t('close'),
					closeIcon: true
				}}
			>
				<Text>{t('power_bi_api_key_generate_confirmation')}</Text>
			</KbModal>
		</Stack>
	);
};

export default IntegrationPage;
