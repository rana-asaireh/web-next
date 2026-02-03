'use client';

import {Grid} from '@mantine/core';
import {ReactNode} from 'react';
import AlertTemplatesMenu from '@settings/_lib/components/alert-templates/alert-templates-menu';
import AlertTemplatesContainer from '@settings/_lib/components/alert-templates/alert-templates-container';
import {useSelectedTemplate} from '@settings/_lib/hooks/alert-templates/use-selected-template';

const AlertTemplatesPage = (): ReactNode => {
	const {selectedTemplate, isCreating, handleTemplateSelect, startCreating} = useSelectedTemplate();

	return (
		<Grid>
			<Grid.Col span={4}>
				<AlertTemplatesMenu
					selectedTemplate={selectedTemplate}
					onTemplateSelect={handleTemplateSelect}
					onAddTemplate={startCreating}
				/>
			</Grid.Col>
			<Grid.Col span={8}>
				<AlertTemplatesContainer selectedTemplate={selectedTemplate} isCreating={isCreating} />
			</Grid.Col>
		</Grid>
	);
};

export default AlertTemplatesPage;
