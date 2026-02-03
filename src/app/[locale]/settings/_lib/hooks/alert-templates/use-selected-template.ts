'use client';

import {useState} from 'react';
import {IEmailTemplate, IUseSelectedTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useSelectedTemplate = (): IUseSelectedTemplate => {
	const [selectedTemplate, setSelectedTemplate] = useState<IEmailTemplate | null>(null);
	const [isCreating, setIsCreating] = useState(false);

	const handleTemplateSelect = (template: IEmailTemplate): void => {
		setSelectedTemplate(template);
		setIsCreating(false);
	};

	const clearSelectedTemplate = (): void => {
		setSelectedTemplate(null);
	};

	const startCreating = (): void => {
		setSelectedTemplate(null);
		setIsCreating(true);
	};

	const stopCreating = (): void => {
		setIsCreating(false);
	};

	return {
		selectedTemplate,
		isCreating,
		setSelectedTemplate,
		handleTemplateSelect,
		clearSelectedTemplate,
		startCreating,
		stopCreating
	};
};
