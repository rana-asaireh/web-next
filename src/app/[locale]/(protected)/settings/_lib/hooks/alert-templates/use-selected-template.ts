'use client';

import {useState} from 'react';
import {IEmailTemplate, IUseSelectedTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useSelectedTemplate = (): IUseSelectedTemplate => {
	const [selectedTemplate, setSelectedTemplate] = useState<IEmailTemplate | null>(null);
	const [isAddTemplateMode, setIsAddTemplateMode] = useState(false);

	const handleTemplateSelect = (template: IEmailTemplate): void => {
		setSelectedTemplate(template);
		setIsAddTemplateMode(false);
	};

	const clearSelectedTemplate = (): void => {
		setSelectedTemplate(null);
	};

	const handleAddTemplate = (): void => {
		setSelectedTemplate(null);
		setIsAddTemplateMode(true);
	};

	return {
		selectedTemplate,
		isAddTemplateMode,
		setSelectedTemplate,
		handleTemplateSelect,
		clearSelectedTemplate,
		handleAddTemplate
	};
};
