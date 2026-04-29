'use client';

import {useEffect, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {USER_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {getMicrosoftOAuthAuthorizeUrl} from '@users/_lib/utils/user-settings/microsoft-oauth';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IUseIntegrationSettingsReturn} from '@users/_lib/models/user-settings.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const useIntegrationSettings = (): IUseIntegrationSettingsReturn => {
	let isProcessing = false;
	const t = useTranslations('user_settings');
	const pathname = usePathname();
	const router = useRouter();
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData} = useCurrentUserContext();
	const [loading, setLoading] = useState(false);
	const [microsoftAuth, setMicrosoftAuth] = useState(userFullData?.microsoft_authentication);
	const {setErrors, resetErrors} = useError();

	useEffect(() => {
		setMicrosoftAuth(userFullData?.microsoft_authentication);
	}, [userFullData?.microsoft_authentication]);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const code = params.get('code');
		const error = params.get('error');
		if (code && !isProcessing) {
			isProcessing = true;
			resetErrors();
			setLoading(true);
			(async () => {
				try {
					const redirectUri = window.location.origin + pathname;
					const response = await kbFetch<IUserFullData>(
						USER_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGIN'}),
						{
							method: 'PUT',
							payload: {code, redirect_uri: redirectUri}
						}
					);
					setMicrosoftAuth(response.microsoft_authentication);
					router.replace(pathname);
					showSuccessToast({message: t('account_connected_successfully')});
				} catch (err) {
					setErrors(err as Errors);
				} finally {
					setLoading(false);
				}
			})();

			return;
		}
		if (error) {
			showDangerToast({message: t('error_while_logging_in_to_microsoft')});
		}
	}, []);

	const redirectToMicrosoftLogin = () => {
		const redirectUri = window.location.origin + pathname;
		const authUrl = getMicrosoftOAuthAuthorizeUrl(websiteSettings, redirectUri);
		if (!authUrl) return;
		setLoading(true);
		window.location.href = authUrl;
	};

	const revokeMicrosoftAuth = async () => {
		resetErrors();
		setLoading(true);
		try {
			const response = await kbFetch<IUserFullData>(
				USER_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGOUT'}),
				{
					method: 'PUT'
				}
			);
			setMicrosoftAuth(response.microsoft_authentication);
			router.replace(pathname);
			showSuccessToast({message: t('account_disconnected_successfully')});
		} catch (err) {
			setErrors(err as Errors);
		} finally {
			setLoading(false);
		}
	};

	return {
		loading,
		microsoftAuth,
		redirectToMicrosoftLogin,
		revokeMicrosoftAuth
	};
};
