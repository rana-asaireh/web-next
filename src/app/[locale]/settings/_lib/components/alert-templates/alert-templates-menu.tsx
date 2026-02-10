'use client';

import {Box, Card, Divider, Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {KbButton} from '@bloovo/web-core/ui';
import {IconRefresh} from '@tabler/icons-react';
import {ALERT_TEMPLATES_TYPES} from '@settings/_lib/constants/alert-templates.constant';
import {useAlertTemplatesMenu} from '@settings/_lib/hooks/alert-templates/use-alert-templates-menu';
import {IEmailTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import EmailTemplatesList from './email-templates-list';
import CustomEmailTemplatesList from './custom-email-templates-list';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {ALERT_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.alert-templates.permssions';

const AlertTemplatesMenu = ({
	selectedTemplate,
	onTemplateSelect,
	onAddTemplate
}: {
	selectedTemplate: IEmailTemplate | null;
	onTemplateSelect: (template: IEmailTemplate) => void;
	onAddTemplate: () => void;
}): ReactNode => {
	const t = useTranslations('alert_templates');
	const {
		activeTab,
		isEmailTemplatesTab,
		isResettingAll,
		isResetModalOpen,
		isCustomEmailsEnabled,
		setActiveTab,
		toggleResetModal,
		resetAllEmailTemplates
	} = useAlertTemplatesMenu();

	return (
		<>
			<Card radius="md" p={0}>
				<Stack py="md">
					<Title order={5} px="md">
						{t('templates')}
					</Title>
					<Divider />
					<Stack gap="lg" px="md">
						{isCustomEmailsEnabled && (
							<KbTabs
								tabs={ALERT_TEMPLATES_TYPES({t, isCustomEmailsEnabled})}
								activeTab={activeTab}
								onTabChange={(value) => setActiveTab(value)}
							/>
						)}
						<KbProtected
							requiredPermissions={
								ALERT_TEMPLATES_PERMISSIONS.canResetAlertTemplates().requiredPermissions
							}
						>
							<KbButton
								schema={{
									label: t('reset_all_email_templates'),
									rightSection: <IconRefresh />,
									variant: 'light'
								}}
								onClick={toggleResetModal}
							/>
						</KbProtected>
						{isEmailTemplatesTab && (
							<EmailTemplatesList
								selectedTemplate={selectedTemplate}
								onTemplateSelect={onTemplateSelect}
							/>
						)}
					</Stack>
					{isCustomEmailsEnabled && (
						<>
							<Divider my="sm" />
							<Box px="md">
								{!isEmailTemplatesTab && (
									<CustomEmailTemplatesList
										selectedTemplate={selectedTemplate}
										onTemplateSelect={onTemplateSelect}
										onAddTemplate={onAddTemplate}
									/>
								)}
							</Box>
						</>
					)}
				</Stack>
			</Card>

			<KbModal
				opened={isResetModalOpen}
				onCloseModal={toggleResetModal}
				onSubmitClick={() => resetAllEmailTemplates({t})}
				isModalFooterDisabled={isResettingAll}
				modalSchema={{
					title: t('reset_all_modal_title'),
					submitLabel: t('submit'),
					closeLabel: t('cancel'),
					closeIcon: true,
					disabled: isResettingAll
				}}
			>
				<Text size="md">{t('reset_all_modal_content')}</Text>
			</KbModal>
		</>
	);
};

export default AlertTemplatesMenu;
