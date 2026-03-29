import {Flex, Stack, Text} from '@mantine/core';
import {ReactNode} from 'react';
import {KbButton, KbInputsRenderer, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {ALERT_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.alert-templates.permssions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useEmailTemplateFormActions} from '@settings/_lib/hooks/alert-templates/use-email-template-form-actions';
import {Errors} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {AlertTemplatesTabValues} from '@settings/_lib/models/alert-templates/alert-templates.type';

const EmailTemplateForm = ({
	alertType,
	selectedLanguage,
	isSubmitting,
	isCustomTemplate,
	isAddTemplateMode,
	error,
	onReset,
	onPreview
}: {
	alertType: AlertTemplatesTabValues;
	selectedLanguage: string;
	isSubmitting: boolean;
	isCustomTemplate: boolean;
	isAddTemplateMode: boolean;
	error: Errors | null;
	onReset: () => void;
	onPreview: () => void;
}): ReactNode => {
	const t = useTranslations('alert_templates');
	const {subjectSchema, contentSchema, isResetModalOpen, openResetModal, closeResetModal, handleResetConfirm} =
		useEmailTemplateFormActions({alertType, selectedLanguage, onReset});
	const isEmailAlertType = alertType === 'email-templates';
	const isNotificationAlertType = alertType === 'notifications-templates';

	return (
		<>
			<Stack key={selectedLanguage}>
				<Flex justify="center" mt="md">
					<KbLogo />
				</Flex>
				{subjectSchema && <KbInputsRenderer inputSchema={subjectSchema} key={subjectSchema.name} />}
				<KbInputsRenderer inputSchema={contentSchema} key={contentSchema.name} />
				{error?.message && (
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
					</KbBlockquoteMessage>
				)}
				<KbProtected
					requiredPermissions={ALERT_TEMPLATES_PERMISSIONS.canUpdateAlertTemplates().requiredPermissions}
				>
					<Flex justify="flex-end" gap="sm">
						{!isCustomTemplate && isEmailAlertType && (
							<KbFormButtonWrapper>
								<KbButton
									schema={{
										label: t('reset'),
										variant: 'light'
									}}
									onClick={openResetModal}
								/>
							</KbFormButtonWrapper>
						)}
						{(isEmailAlertType || isNotificationAlertType) && (
							<KbFormButtonWrapper>
								<KbButton
									schema={{
										label: t('preview'),
										variant: 'light'
									}}
									onClick={onPreview}
								/>
							</KbFormButtonWrapper>
						)}
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									type: 'submit',
									label: t(isAddTemplateMode ? 'create' : 'update'),
									variant: 'filled',
									loading: isSubmitting
								}}
							/>
						</KbFormButtonWrapper>
					</Flex>
				</KbProtected>
			</Stack>

			<KbModal
				opened={isResetModalOpen}
				onCloseModal={closeResetModal}
				onSubmitClick={handleResetConfirm}
				modalSchema={{
					title: t('reset_template_modal_title'),
					submitLabel: t('submit'),
					closeLabel: t('cancel'),
					closeIcon: true
				}}
			>
				<Text size="md">{t('reset_template_modal_content')}</Text>
			</KbModal>
		</>
	);
};

export default EmailTemplateForm;
