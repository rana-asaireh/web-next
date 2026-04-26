'use client';

import {Box, Divider, Flex, Group, InputLabel, SimpleGrid, Stack, Title} from '@mantine/core';
import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IEmailTemplateDetailsProps} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {useEmailTemplateForm} from '@settings/_lib/hooks/alert-templates/use-email-template-form';
import EmailTemplateForm from './email-template-form';
import EmailTemplatePreview from './email-template-preview';
import AutomatedEmailConfigs from './automated-email-configs';
import {handleFormErrors} from '@bloovo/web-core/error';
import EmailTemplateVariables from './email-template-variables';

const EmailTemplateDetails = ({
	selectedTemplate,
	alertType,
	isAddTemplateMode,
	hasCreated,
	setHasCreated
}: IEmailTemplateDetailsProps): ReactNode => {
	const t = useTranslations('alert_templates');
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
		error,
		setSelectedLanguage,
		onSubmit,
		onReset,
		onPreview,
		onExitPreview,
		onDateTimeSubmit
	} = useEmailTemplateForm({selectedTemplate, alertType, t, isAddTemplateMode, hasCreated, setHasCreated});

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
						<KbInputsRenderer inputSchema={enabledSchema} key={enabledSchema.name} />
					</Flex>
					<Box bg="var(--mantine-color-primary-1)" p="md">
						<KbTabs
							tabs={languageTabs}
							activeTab={selectedLanguage}
							onTabChange={(value) => setSelectedLanguage(value as string)}
						/>
					</Box>
					{isDelayShown && (
						<>
							<Box px="md">
								<Group gap="lg" align="flex-start">
									<Stack justify="center" gap="sm">
										<InputLabel>{t('is_delay')}</InputLabel>
										<KbInputsRenderer inputSchema={delayEnabledToggleSchema} />
									</Stack>
									{delayEnabled && (
										<Box w="180px">
											<KbInputsRenderer inputSchema={{...delaySchema, size: 'md'}} />
										</Box>
									)}
								</Group>
							</Box>
							<Divider />
						</>
					)}
					{isCustomTemplate && (
						<>
							<Box px="md">
								<AutomatedEmailConfigs
									automatedEmailToggleSchema={automatedEmailToggleSchema}
									emailTimingSchema={emailTimingSchema}
									referencePointSchema={referencePointSchema}
									methods={methods}
									onDateTimeSubmit={onDateTimeSubmit}
								/>
							</Box>
							<Divider />
						</>
					)}
					<Stack
						pos="sticky"
						pt="sm"
						top="var(--app-shell-header-height)"
						bg="var(--mantine-color-body)"
						style={{zIndex: 50}}
					>
						<Box px="md">
							<EmailTemplateVariables variables={templateVariables} alertType={alertType} />
						</Box>
						<Divider />
					</Stack>
					<Box px="md">
						<EmailTemplateForm
							alertType={alertType}
							selectedLanguage={selectedLanguage}
							isSubmitting={isSubmitting}
							isCustomTemplate={isCustomTemplate}
							isAddTemplateMode={isAddTemplateMode}
							error={error}
							onReset={onReset}
							onPreview={onPreview}
						/>
					</Box>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default EmailTemplateDetails;
