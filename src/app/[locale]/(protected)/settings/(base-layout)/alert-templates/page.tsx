'use client';

import {Grid} from '@mantine/core';
import {ReactNode} from 'react';
import AlertTemplatesMenu from '@settings/_lib/components/alert-templates/alert-templates-menu';
import AlertTemplatesContainer from '@settings/_lib/components/alert-templates/alert-templates-container';
import {useSelectedTemplate} from '@settings/_lib/hooks/alert-templates/use-selected-template';

const AlertTemplatesPage = (): ReactNode => {
	const {selectedTemplate, isAddTemplateMode, hasCreated, handleTemplateSelect, handleAddTemplate, setHasCreated} =
		useSelectedTemplate();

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
				<AlertTemplatesContainer
					selectedTemplate={selectedTemplate}
					isAddTemplateMode={isAddTemplateMode}
					hasCreated={hasCreated}
					setHasCreated={setHasCreated}
				/>
			</Grid.Col>
		</Grid>
	);
};

export default AlertTemplatesPage;
