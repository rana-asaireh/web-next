import {useState} from 'react';
import {ALERT_TEMPLATES_TAB_VALUES} from '@settings/_lib/constants/alert-templates.constant';
import {ALERT_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IUseAlertTemplatesMenu} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useAlertTemplatesMenu = (): IUseAlertTemplatesMenu => {
	const {settings} = useWebsiteSettings();
	const {custom_email_enabled, sms_settings} = settings ?? {};
	const [activeTab, setActiveTab] = useState(ALERT_TEMPLATES_TAB_VALUES.EMAIL_TEMPLATES);
	const [isResettingAll, setIsResettingAll] = useState(false);
	const [isResetModalOpen, setIsResetModalOpen] = useState(false);
	const isEmailTemplatesTab = activeTab === ALERT_TEMPLATES_TAB_VALUES.EMAIL_TEMPLATES;
	const isCustomEmailsEnabled = custom_email_enabled ?? false;
	const isSmsEnabled = sms_settings?.enabled ?? false;

	const toggleResetModal = (): void => {
		setIsResetModalOpen(!isResetModalOpen);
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
			toggleResetModal();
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
		toggleResetModal,
		resetAllEmailTemplates
	};
};
