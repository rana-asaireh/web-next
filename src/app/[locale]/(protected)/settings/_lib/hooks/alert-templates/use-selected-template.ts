'use client';

import {useCallback, useState} from 'react';
import {IEmailTemplate, IUseSelectedTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useSelectedTemplate = (): IUseSelectedTemplate => {
	const [selectedTemplate, setSelectedTemplate] = useState<IEmailTemplate | null>(null);
	const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
	const [isAddTemplateMode, setIsCreating] = useState(false);

	const handleTemplateSelect = (template: IEmailTemplate): void => {
		setSelectedTemplate(template);
		setSelectedTemplateId(template._id);
		setIsCreating(false);
	};

	const syncSelectedTemplate = useCallback(
		(templates: IEmailTemplate[]): void => {
			if (!selectedTemplateId) {
				return;
			}

			const latestSelectedTemplate = templates.find((template) => template._id === selectedTemplateId) || null;
			setSelectedTemplate(latestSelectedTemplate);
		},
		[selectedTemplateId]
	);

	const clearSelectedTemplate = (): void => {
		setSelectedTemplate(null);
		setSelectedTemplateId(null);
	};

	const handleAddTemplate = (): void => {
		setSelectedTemplate(null);
		setSelectedTemplateId(null);
		setIsCreating(true);
	};

	const stopCreating = (): void => {
		setIsCreating(false);
	};

	return {
		selectedTemplate,
		isAddTemplateMode,
		setSelectedTemplate,
		handleTemplateSelect,
		syncSelectedTemplate,
		clearSelectedTemplate,
		handleAddTemplate,
		stopCreating
	};
};
