'use client';

import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {Box, Card, Divider, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode, useState} from 'react';
import {
	ALERT_TEMPLATES_USAGE_TYPES,
	ALERT_TEMPLATES_USAGE_TAB_VALUES
} from '@settings/_lib/constants/alert-templates.constant';
import {IEmailTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import EmailTemplateDetails from './email-template-details';
import {AlertTemplatesTabValues} from '@settings/_lib/models/alert-templates/alert-templates.type';

const AlertTemplatesContainer = ({
	selectedTemplate,
	isAddTemplateMode,
	hasCreated,
	setHasCreated
}: {
	selectedTemplate: IEmailTemplate | null;
	isAddTemplateMode: boolean;
	hasCreated: boolean;
	setHasCreated: (value: boolean) => void;
}): ReactNode => {
	const t = useTranslations('alert_templates');
	const {settings} = useWebsiteSettings();
	const [activeTab, setActiveTab] = useState<AlertTemplatesTabValues>(
		ALERT_TEMPLATES_USAGE_TAB_VALUES.EMAIL_TEMPLATES as AlertTemplatesTabValues
	);
	const isSmsEnabled = settings?.sms_settings?.enabled ?? false;

	if (!selectedTemplate && !isAddTemplateMode) {
		return null;
	}

	return (
		<Card radius="md" px={0} style={{overflow: 'visible'}}>
			<Title order={5} px="md">
				{t('template_details')}
			</Title>
			<Divider my="lg" />
			<Box px="md">
				<KbTabs
					tabs={ALERT_TEMPLATES_USAGE_TYPES({t, isSmsEnabled})}
					activeTab={activeTab}
					onTabChange={(value) => setActiveTab(value as AlertTemplatesTabValues)}
				/>
			</Box>
			<Divider my="lg" />
			<EmailTemplateDetails
				selectedTemplate={selectedTemplate}
				alertType={activeTab}
				isAddTemplateMode={isAddTemplateMode}
				hasCreated={hasCreated}
				setHasCreated={setHasCreated}
			/>
		</Card>
	);
};

export default AlertTemplatesContainer;
