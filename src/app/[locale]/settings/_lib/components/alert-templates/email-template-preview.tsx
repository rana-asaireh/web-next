import {Box, Card, Flex, Stack, Title} from '@mantine/core';
import {ReactNode} from 'react';
import {KbButton, KbSafeHtml} from '@bloovo/web-core/ui';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {useTranslations} from 'next-intl';
import {IEmailTemplatePreviewProps} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {useEmailTemplatePreview} from '@settings/_lib/hooks/alert-templates/use-email-template-preview';

const EmailTemplatePreview = ({
	subject,
	content,
	isCustom,
	layoutContent,
	onExitPreview,
	selectedLanguage
}: IEmailTemplatePreviewProps): ReactNode => {
	const t = useTranslations('alert_templates');
	const {displaySubject, displayContent, processedLayoutContent} = useEmailTemplatePreview({
		subject,
		content,
		isCustom,
		layoutContent,
		t
	});
	const isEn = selectedLanguage === 'EN';
	const direction = isEn ? 'ltr' : undefined;

	const renderCustomPreview = (): ReactNode => (
		<Stack gap="lg">
			<Flex justify="center">
				<KbLogo />
			</Flex>
			<Title order={6} ta="center" style={{direction}}>
				{displaySubject}
			</Title>
			<Box p="md" style={{direction}}>
				<KbSafeHtml html={displayContent} />
			</Box>
		</Stack>
	);

	const renderNonCustomPreview = (): ReactNode => {
		if (processedLayoutContent) {
			return (
				<Stack gap="xl" style={{direction}}>
					<Flex justify="flex-end">
						<KbLogo />
					</Flex>
					<Title order={6} ta="center">
						{displaySubject}
					</Title>
					<KbSafeHtml html={processedLayoutContent} />
				</Stack>
			);
		}

		// Fallback if no layout content
		return (
			<Box style={{direction}}>
				<KbSafeHtml html={displayContent} />
			</Box>
		);
	};

	return (
		<Card withBorder bg="#f2f3f9" mb="-16px" mt="-lg" radius={0}>
			<Stack gap="xl">
				<Box>{isCustom ? renderCustomPreview() : renderNonCustomPreview()}</Box>
				<Flex justify="flex-end" mb="lg">
					<KbFormButtonWrapper>
						<KbButton
							schema={{
								label: t('exit_preview')
							}}
							onClick={onExitPreview}
						/>
					</KbFormButtonWrapper>
				</Flex>
			</Stack>
		</Card>
	);
};

export default EmailTemplatePreview;
