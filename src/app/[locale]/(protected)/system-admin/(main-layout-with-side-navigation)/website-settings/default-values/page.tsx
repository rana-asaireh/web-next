'use client';

import {ReactNode} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Divider, Grid, Group, Stack, Text, Card} from '@mantine/core';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useDefaultValuesForm} from '@system-admin/_lib/hooks/website-settings/use-default-values-form';
import {
	getDefaultValuesGeneralSchema,
	getDefaultValuesJobPostSchema,
	getDefaultValuesJobSeekerSchema
} from '@system-admin/_lib/utils/default-values-schema';

const DefaultValuesPage = (): ReactNode => {
	const locale = useLocale().toUpperCase();
	const t = useTranslations('website_settings');
	const {methods, loading, error, handleUpdateDefaultValues} = useDefaultValuesForm();
	const jobSeekerSchema = getDefaultValuesJobSeekerSchema({t, locale});
	const jobPostSchema = getDefaultValuesJobPostSchema({t, locale});
	const generalSchema = getDefaultValuesGeneralSchema({t, locale});

	return (
		<Stack>
			<KbBackWithTitle title={t('default_values')} />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(handleUpdateDefaultValues, handleFormErrors)}>
						<Stack>
							<Text fw={700}>{t('job_seeker')}</Text>
							<Grid>
								{jobSeekerSchema.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6, lg: 4}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('job_post')}</Text>
							<Grid>
								{jobPostSchema.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6, lg: 4}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Grid>
								{generalSchema.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6, lg: 4}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							{error?.message && <KbBlockquoteMessage>{error.message}</KbBlockquoteMessage>}
						</Stack>
						<Group justify="flex-start" mt="lg">
							<KbFormButtonWrapper>
								<KbButton
									schema={{
										label: t('update'),
										type: 'submit',
										fullWidth: false,
										loading
									}}
								/>
							</KbFormButtonWrapper>
						</Group>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</Stack>
	);
};

export default DefaultValuesPage;
