import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {
	getEmailTemplateSubjectSchema,
	getEmailTemplateContentSchema
} from '@settings/_lib/utils/alert-templates/email-template-details.schema';
import {
	IUseEmailTemplateFormActions,
	IUseEmailTemplateFormActionsProps
} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useEmailTemplateFormActions = ({
	alertType,
	selectedLanguage,
	onReset
}: IUseEmailTemplateFormActionsProps): IUseEmailTemplateFormActions => {
	const t = useTranslations('alert_templates');
	const [isResetModalOpen, setIsResetModalOpen] = useState(false);

	const subjectSchema = getEmailTemplateSubjectSchema({t, alertType, selectedLanguage});
	const contentSchema = getEmailTemplateContentSchema({t, alertType, selectedLanguage});

	const openResetModal = (): void => {
		setIsResetModalOpen(true);
	};

	const closeResetModal = (): void => {
		setIsResetModalOpen(false);
	};

	const handleResetConfirm = (): void => {
		onReset();
		setIsResetModalOpen(false);
	};

	return {
		subjectSchema,
		contentSchema,
		isResetModalOpen,
		openResetModal,
		closeResetModal,
		handleResetConfirm
	};
};
