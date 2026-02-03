'use client';

import {Box, Divider, Flex, Group, InputLabel, SimpleGrid, Stack, TextInput, Title} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IEmailTemplateDetailsProps} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {useEmailTemplateForm} from '@settings/_lib/hooks/alert-templates/use-email-template-form';
import EmailTemplateVariables from './email-template-variables';
import EmailTemplateForm from './email-template-form';
import EmailTemplatePreview from './email-template-preview';
import DateTimeCounterModal from '../date-time-counter-modal/date-time-counter-modal';
import {handleFormErrors} from '@bloovo/web-core/error';

const EmailTemplateDetails = ({selectedTemplate, usageType, isCreating}: IEmailTemplateDetailsProps): ReactNode => {
	const t = useTranslations('alert_templates');
	const [isDateTimeModalOpen, {open: openDateTimeModal, close: closeDateTimeModal}] = useDisclosure(false);

	const {
		methods,
		selectedLanguage,
		languageTabs,
		templateVariables,
		isSubmitting,
		enabledSchema,
		customTemplateSchema,
		delayEnabledToggleSchema,
		delaySchema,
		automatedEmailToggleSchema,
		emailTimingSchema,
		referencePointSchema,
		isPreviewOpen,
		previewData,
		isCustomTemplate,
		layoutContent,
		isDelayShown,
		delayEnabled,
		scheduleEmailEnabled,
		emailScheduleLabel,
		error,
		setSelectedLanguage,
		onSubmit,
		onReset,
		onPreview,
		onExitPreview,
		onDateTimeSubmit
	} = useEmailTemplateForm({selectedTemplate, usageType, t, isCreating});

	const handleDateTimeSubmit = (values: {days: number; hours: number}): void => {
		onDateTimeSubmit(values);
		closeDateTimeModal();
	};

	if (isPreviewOpen) {
		return (
			<EmailTemplatePreview
				subject={previewData.subject}
				content={previewData.content}
				isCustom={isCustomTemplate}
				layoutContent={layoutContent}
				onExitPreview={onExitPreview}
			/>
		);
	}

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack>
					{isCustomTemplate && (
						<Box px="md">
							<Stack gap="md">
								<SimpleGrid cols={{base: 1, sm: 2}}>
									{customTemplateSchema.map((schema) => (
										<KbInputsRenderer key={schema.name} inputSchema={schema} />
									))}
								</SimpleGrid>
							</Stack>
						</Box>
					)}
					{isCustomTemplate && <Divider />}
					<Flex justify="space-between" align="center" px="md">
						<Title order={5}>{t('template_editor')}</Title>
						<KbInputsRenderer inputSchema={enabledSchema} />
					</Flex>
					<Box bg="var(--mantine-color-primary-1)" p="md">
						<KbTabs
							tabs={languageTabs}
							activeTab={selectedLanguage}
							onTabChange={(value) => setSelectedLanguage(value as string)}
						/>
					</Box>
					{isDelayShown && (
						<Box px="md">
							<SimpleGrid cols={1}>
								<Box w="fit-content">
									<KbInputsRenderer inputSchema={delayEnabledToggleSchema} />
								</Box>
								{delayEnabled && (
									<Group gap="lg" align="center">
										<InputLabel required>{t('after')}</InputLabel>
										<Box w="fit-content">
											<KbInputsRenderer inputSchema={delaySchema} />
										</Box>
									</Group>
								)}
							</SimpleGrid>
						</Box>
					)}
					{isDelayShown && <Divider />}
					{isCustomTemplate && (
						<Box px="md">
							<Stack gap="md">
								<KbInputsRenderer inputSchema={automatedEmailToggleSchema} />
								{scheduleEmailEnabled && (
									<SimpleGrid cols={{base: 1, sm: 3}}>
										<KbInputsRenderer inputSchema={emailTimingSchema} />
										<KbInputsRenderer inputSchema={referencePointSchema} />
										<TextInput
											label={t('configure_timing_for_email')}
											value={emailScheduleLabel}
											readOnly
											onClick={openDateTimeModal}
											styles={{input: {cursor: 'pointer'}}}
										/>
									</SimpleGrid>
								)}
							</Stack>
						</Box>
					)}
					{isCustomTemplate && scheduleEmailEnabled && <Divider />}
					<Box px="md">
						<EmailTemplateVariables variables={templateVariables} />
					</Box>
					<Divider />
					<Box px="md">
						<EmailTemplateForm
							usageType={usageType}
							selectedLanguage={selectedLanguage}
							isSubmitting={isSubmitting}
							isCustomTemplate={isCustomTemplate}
							isCreating={isCreating}
							error={error}
							onReset={onReset}
							onPreview={onPreview}
						/>
					</Box>
				</Stack>
			</form>
			<DateTimeCounterModal
				opened={isDateTimeModalOpen}
				onClose={closeDateTimeModal}
				onSubmit={handleDateTimeSubmit}
				initialDays={methods.getValues('schedule_email_config.days')}
				initialHours={methods.getValues('schedule_email_config.hours')}
			/>
		</FormProvider>
	);
};

export default EmailTemplateDetails;
