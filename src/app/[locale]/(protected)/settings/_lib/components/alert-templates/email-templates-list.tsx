import {Stack, Text, Paper, ScrollArea, Box} from '@mantine/core';
import {ReactNode} from 'react';
import {useAlertTemplates} from '@settings/_lib/hooks/alert-templates/use-alert-templates';
import {IEmailTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {useTranslations} from 'next-intl';
import AlertTemplateName from './alert-template-name';
import EmailTemplatesListSkeleton from './email-templates-list-skeleton';
import classes from './styles/alert-templates.module.css';

const EmailTemplatesList = ({
	selectedTemplate,
	onTemplateSelect
}: {
	selectedTemplate: IEmailTemplate | null;
	onTemplateSelect: (template: IEmailTemplate) => void;
}): ReactNode => {
	const t = useTranslations('alert_templates');
	const {emailTemplates, isLoadingEmailTemplates} = useAlertTemplates();
	const allTemplates = Object.entries(emailTemplates || {}).sort();

	return isLoadingEmailTemplates ? (
		<EmailTemplatesListSkeleton />
	) : (
		<Stack gap="md">
			{allTemplates.map(([categoryKey, templates]) =>
				templates && !!templates.length ? (
					<Paper key={categoryKey} withBorder p="md" radius="md" mah={300}>
						<Stack gap="sm">
							<Text size="md" fw={600}>
								{t(`${categoryKey}`)}
							</Text>
							<ScrollArea.Autosize
								classNames={{content: classes.scrollAreaContent}}
								mah={220}
								scrollbarSize={6}
							>
								<Stack gap="xs">
									{templates.map((template: IEmailTemplate) => (
										<Box key={template._id}>
											<AlertTemplateName
												key={template._id}
												template={template}
												textSchema={{tt: 'capitalize'}}
												isSelected={selectedTemplate?._id === template._id}
												onSelect={onTemplateSelect}
											/>
										</Box>
									))}
								</Stack>
							</ScrollArea.Autosize>
						</Stack>
					</Paper>
				) : null
			)}
		</Stack>
	);
};

export default EmailTemplatesList;
