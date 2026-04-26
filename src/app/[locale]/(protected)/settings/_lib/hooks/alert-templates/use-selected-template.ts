'use client';

import {useState} from 'react';
import {IEmailTemplate, IUseSelectedTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useSelectedTemplate = (): IUseSelectedTemplate => {
	const [selectedTemplate, setSelectedTemplate] = useState<IEmailTemplate | null>(null);
	const [isAddTemplateMode, setIsCreating] = useState(false);
	const [hasCreated, setHasCreated] = useState(false);

	const handleTemplateSelect = (template: IEmailTemplate): void => {
		setSelectedTemplate(template);
		setIsCreating(false);
		setHasCreated(false);
	};

	const clearSelectedTemplate = (): void => {
		setSelectedTemplate(null);
	};

	const handleAddTemplate = (): void => {
		setSelectedTemplate(null);
		setIsCreating(true);
		setHasCreated(false);
	};

	const stopCreating = (): void => {
		setIsCreating(false);
	};

	return {
		selectedTemplate,
		isAddTemplateMode,
		hasCreated,
		setSelectedTemplate,
		setHasCreated,
		handleTemplateSelect,
		clearSelectedTemplate,
		handleAddTemplate,
		stopCreating
	};
};
