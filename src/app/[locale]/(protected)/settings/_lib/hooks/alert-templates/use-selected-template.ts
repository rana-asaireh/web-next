'use client';

import {useState} from 'react';
import {IEmailTemplate, IUseSelectedTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useSelectedTemplate = (): IUseSelectedTemplate => {
	const [selectedTemplate, setSelectedTemplate] = useState<IEmailTemplate | null>(null);
	const [isAddTemplateMode, setIsCreating] = useState(false);
	const [addTemplateKey, setAddTemplateKey] = useState(0);

	const handleTemplateSelect = (template: IEmailTemplate): void => {
		setSelectedTemplate(template);
		setIsCreating(false);
	};

	const clearSelectedTemplate = (): void => {
		setSelectedTemplate(null);
	};

	const handleAddTemplate = (): void => {
		setSelectedTemplate(null);
		setIsCreating(true);
		setAddTemplateKey((key) => key + 1);
	};

	const stopCreating = (): void => {
		setIsCreating(false);
	};

	return {
		selectedTemplate,
		isAddTemplateMode,
		addTemplateKey,
		setSelectedTemplate,
		handleTemplateSelect,
		clearSelectedTemplate,
		handleAddTemplate,
		stopCreating
	};
};
