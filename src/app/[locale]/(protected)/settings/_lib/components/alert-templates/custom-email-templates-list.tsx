'use client';

import {Loader, Stack, Flex, ScrollArea, Box} from '@mantine/core';
import {ReactNode} from 'react';
import {useAlertTemplates} from '@settings/_lib/hooks/alert-templates/use-alert-templates';
import {IEmailTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {KbButton} from '@bloovo/web-core/ui';
import {IconAppWindow} from '@tabler/icons-react';
import AlertTemplateName from './alert-template-name';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useCustomEmailTemplatesActions} from '@settings/_lib/hooks/alert-templates/use-custom-email-templates-actions';
import {useTranslations} from 'next-intl';
import classes from './styles/alert-templates.module.css';

const CustomEmailTemplatesList = ({
	selectedTemplate,
	onTemplateSelect,
	onAddTemplate
}: {
	selectedTemplate: IEmailTemplate | null;
	onTemplateSelect: (template: IEmailTemplate) => void;
	onAddTemplate: () => void;
}): ReactNode => {
	const t = useTranslations('alert_templates');
	const {customTemplates, isLoadingCustomTemplates} = useAlertTemplates();
	const {requiredPermissions, buildTemplateActionsItem, handleCustomEmailActions} = useCustomEmailTemplatesActions();
	const allTemplates: IEmailTemplate[] = Object.values(customTemplates || {}).flat();

	return (
		<>
			{isLoadingCustomTemplates ? (
				<Stack align="center" py="md">
					<Loader size="sm" />
				</Stack>
			) : (
				<Stack>
					<KbButton
						schema={{
							type: 'submit',
							label: t('create_template'),
							leftSection: <IconAppWindow />,
							variant: 'filled'
						}}
						onClick={onAddTemplate}
					/>

					<ScrollArea.Autosize
						classNames={{content: classes.scrollAreaContent}}
						mah="100vh"
						scrollbarSize={6}
					>
						<Stack>
							{allTemplates.map((template) => (
								<Flex justify="space-between" align="center" key={template._id} gap="md">
									<Box maw="85%">
										<AlertTemplateName
											template={template}
											textSchema={{fz: 'sm'}}
											isSelected={selectedTemplate?._id === template._id}
											onSelect={onTemplateSelect}
										/>
									</Box>
									<KbListSecondaryCardActions
										requiredPermissions={requiredPermissions}
										itemTitle={template.name}
										actionsModalSchema={{
											submitLabel: t('submit')
										}}
										t={t}
										item={buildTemplateActionsItem(template)}
										onClickDeleteButton={handleCustomEmailActions}
										onClickEditButton={() => undefined}
									/>
								</Flex>
							))}
						</Stack>
					</ScrollArea.Autosize>
				</Stack>
			)}
		</>
	);
};

export default CustomEmailTemplatesList;
