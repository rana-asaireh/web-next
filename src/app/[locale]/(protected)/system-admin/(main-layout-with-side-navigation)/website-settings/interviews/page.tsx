'use client';

import {ReactNode} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Card, Divider, Grid, Group, Stack, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useInterviewsSettingsForm} from '@system-admin/_lib/hooks/website-settings/use-interviews-settings-form';
import {
	getInterviewMeetingLinkPasscodeRowSchema,
	getInterviewTimeZoneSchema,
	getOutlookProviderUrlSchema
} from '@system-admin/_lib/utils/interviews-settings';

const InterviewsPage = (): ReactNode => {
	const locale = useLocale().toUpperCase();
	const t = useTranslations('website_settings');
	const {methods, loading, error, visibleToggleSchemas, handleUpdateInterviewsSettings} = useInterviewsSettingsForm();
	const timeZoneSchema = getInterviewTimeZoneSchema({t, locale});
	const zoomSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_zoom_link',
		passcodeFieldName: 'meeting_zoom_passcode'
	});
	const teamsSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_teams_link',
		passcodeFieldName: 'meeting_teams_passcode'
	});
	const googleMeetSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_google_meet_link',
		passcodeFieldName: 'meeting_google_meet_passcode'
	});
	const webexSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_webex_link',
		passcodeFieldName: 'meeting_webex_passcode'
	});
	const otherSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_other_link',
		passcodeFieldName: 'meeting_other_passcode'
	});
	const outlookSchema = getOutlookProviderUrlSchema({t});

	return (
		<Stack>
			<KbBackWithTitle title={t('interviews')} />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(handleUpdateInterviewsSettings, handleFormErrors)}>
						<Stack>
							<Grid>
								{visibleToggleSchemas.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Grid>
								{timeZoneSchema.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('zoom')}</Text>
							<Grid>
								{zoomSchema.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('microsoft_teams')}</Text>
							<Grid>
								{teamsSchema.map((item) => (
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
								{googleMeetSchema.map((item) => (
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
								{webexSchema.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Text fw={700}>{t('other')}</Text>
							<Grid>
								{otherSchema.map((item) => (
									<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
										<KbInputsRenderer inputSchema={item} />
									</Grid.Col>
								))}
							</Grid>
							<Card.Section inheritPadding={false}>
								<Divider />
							</Card.Section>
							<Grid>
								{outlookSchema.map((item) => (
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
		</Stack>
	);
};

export default InterviewsPage;
