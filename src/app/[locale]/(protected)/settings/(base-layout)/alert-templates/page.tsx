'use client';

import {Grid} from '@mantine/core';
import {ReactNode, useEffect} from 'react';
import AlertTemplatesMenu from '@settings/_lib/components/alert-templates/alert-templates-menu';
import AlertTemplatesContainer from '@settings/_lib/components/alert-templates/alert-templates-container';
import {useSelectedTemplate} from '@settings/_lib/hooks/alert-templates/use-selected-template';
import {useAlertTemplates} from '@settings/_lib/hooks/alert-templates/use-alert-templates';

const AlertTemplatesPage = (): ReactNode => {
	const {emailTemplates, customTemplates} = useAlertTemplates();
	const {selectedTemplate, isAddTemplateMode, handleTemplateSelect, handleAddTemplate, syncSelectedTemplate} =
		useSelectedTemplate();

	useEffect(() => {
		const allTemplates = [
			...Object.values(emailTemplates || {}).flat(),
			...Object.values(customTemplates || {}).flat()
		];
		syncSelectedTemplate(allTemplates);
	}, [emailTemplates, customTemplates, syncSelectedTemplate]);

	return (
		<Grid>
			<Grid.Col span={{sm: 4}}>
				<AlertTemplatesMenu
					selectedTemplate={selectedTemplate}
					onTemplateSelect={handleTemplateSelect}
					onAddTemplate={handleAddTemplate}
				/>
			</Grid.Col>
			<Grid.Col span={{sm: 8}}>
				<AlertTemplatesContainer selectedTemplate={selectedTemplate} isAddTemplateMode={isAddTemplateMode} />
			</Grid.Col>
		</Grid>
	);
};

export default AlertTemplatesPage;
