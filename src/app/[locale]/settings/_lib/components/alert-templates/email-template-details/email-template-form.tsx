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

const EmailTemplateForm = ({
	usageType,
	selectedLanguage,
	isSubmitting,
	isCustomTemplate,
	isCreating,
	error,
	onReset,
	onPreview
}: {
	usageType: string;
	selectedLanguage: string;
	isSubmitting: boolean;
	isCustomTemplate: boolean;
	isCreating: boolean;
	error: Errors | null;
	onReset: () => void;
	onPreview: () => void;
}): ReactNode => {
	const t = useTranslations('alert_templates');
	const {subjectSchema, contentSchema, isResetModalOpen, openResetModal, closeResetModal, handleResetConfirm} =
		useEmailTemplateFormActions({usageType, selectedLanguage, onReset});

	return (
		<>
			<Stack key={selectedLanguage}>
				<Flex justify="center" mt="md">
					<KbLogo />
				</Flex>
				{subjectSchema && <KbInputsRenderer inputSchema={subjectSchema} />}
				<KbInputsRenderer inputSchema={contentSchema} />
				{error?.message && (
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
					</KbBlockquoteMessage>
				)}
				<KbProtected
					requiredPermissions={ALERT_TEMPLATES_PERMISSIONS.canUpdateAlertTemplates().requiredPermissions}
				>
					<Flex justify="flex-end" gap="sm">
						{!isCustomTemplate && (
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
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									label: t('preview'),
									variant: 'light'
								}}
								onClick={onPreview}
							/>
						</KbFormButtonWrapper>
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									type: 'submit',
									label: t(isCreating ? 'create' : 'update'),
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
