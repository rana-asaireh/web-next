import {getAccountSettingsTabs} from '@users/_lib/utils/get-account-settings-tab';
import {redirect} from 'next/navigation';
import {getTranslations} from 'next-intl/server';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {getCurrentUser} from '@users/_lib/utils/users-management';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export default async function AccountSettingsPage({params}: {params: Promise<{locale: string}>}): Promise<never> {
	const {locale} = await params;
	const t = await getTranslations();

	const userLightData = await getCurrentUser();
	let websiteSettings: IWebsiteSettings | undefined;

	try {
		websiteSettings = await fetchServerApi<IWebsiteSettings>({
			url: SETTINGS_API_LINKS.SETTINGS
		});
	} catch {
		// Website settings fetch failed - continue with undefined
	}

	let userFullData: IUserFullData | undefined;

	if (userLightData?.accessToken) {
		try {
			userFullData = await fetchServerApi<IUserFullData>({
				url: CURRENT_USER_APIS.ME,
				options: {
					headers: {
						Authorization: `Bearer ${userLightData.accessToken}`
					}
				}
			});
		} catch {
			// User fetch failed - fallback to light data logic below
		}
	}

	// Use full user data if available, otherwise fallback to light data (just type)
	// Full user data allows correct permission checks (e.g. isSiteEmployer)
	const userForTabs =
		userFullData ||
		(userLightData
			? ({
					type: userLightData.type
				} as {type: string})
			: undefined);

	const allTabs = getAccountSettingsTabs(t, userForTabs as IUserFullData | undefined, websiteSettings, locale);
	const firstVisibleTab = allTabs.find((tab) => tab.showCondition === true);

	if (!firstVisibleTab) {
		const loginActivityTab = allTabs.find((tab) => tab.value === 'login-activity');
		if (loginActivityTab) {
			redirect(loginActivityTab.path);
		}

		return null;
	}

	redirect(firstVisibleTab.path);
}
