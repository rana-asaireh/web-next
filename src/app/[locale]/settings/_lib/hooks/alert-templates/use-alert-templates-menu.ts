import {useState} from 'react';
import {ALERT_TEMPLATES_TAB_VALUES} from '@settings/_lib/constants/alert-templates.constant';
import {ALERT_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export interface IUseAlertTemplatesMenu {
	activeTab: string;
	isEmailTemplatesTab: boolean;
	isResettingAll: boolean;
	isResetModalOpen: boolean;
	isCustomEmailsEnabled: boolean;
	isSmsEnabled: boolean;
	setActiveTab: (value: string) => void;
	openResetModal: () => void;
	closeResetModal: () => void;
	resetAllEmailTemplates: ({t}: {t: ITranslateFunction}) => Promise<void>;
}

export const useAlertTemplatesMenu = (): IUseAlertTemplatesMenu => {
	const {settings} = useWebsiteSettings();
	const [activeTab, setActiveTab] = useState(ALERT_TEMPLATES_TAB_VALUES.EMAIL_TEMPLATES);
	const [isResettingAll, setIsResettingAll] = useState(false);
	const [isResetModalOpen, setIsResetModalOpen] = useState(false);
	const isEmailTemplatesTab = activeTab === ALERT_TEMPLATES_TAB_VALUES.EMAIL_TEMPLATES;

	// Website settings flags
	const isCustomEmailsEnabled = settings?.custom_email_enabled ?? false;
	const isSmsEnabled = settings?.sms_settings?.enabled ?? false;

	const openResetModal = (): void => {
		setIsResetModalOpen(true);
	};

	const closeResetModal = (): void => {
		setIsResetModalOpen(false);
	};

	const resetAllEmailTemplates = async ({t}: {t: ITranslateFunction}): Promise<void> => {
		setIsResettingAll(true);
		try {
			await kbFetch(ALERT_TEMPLATES_API_LINKS.RESET_ALL_EMAIL_TEMPLATES, {
				method: 'PUT'
			});

			showSuccessToast({
				message: t('reset_all_success')
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					ALERT_TEMPLATES_API_LINKS.EMAIL_TEMPLATES,
					ALERT_TEMPLATES_API_LINKS.CUSTOM_TEMPLATES
				]
			});

			closeResetModal();
		} finally {
			setIsResettingAll(false);
		}
	};

	return {
		activeTab,
		isEmailTemplatesTab,
		isResettingAll,
		isResetModalOpen,
		isCustomEmailsEnabled,
		isSmsEnabled,
		setActiveTab,
		openResetModal,
		closeResetModal,
		resetAllEmailTemplates
	};
};
