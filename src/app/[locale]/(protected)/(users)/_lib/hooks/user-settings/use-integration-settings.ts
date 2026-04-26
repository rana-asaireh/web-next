'use client';

import {useEffect, useState} from 'react';
import {useSearchParams, useRouter, usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {USER_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {getMicrosoftOAuthAuthorizeUrl} from '@users/_lib/utils/user-settings/microsoft-oauth';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IUseIntegrationSettingsReturn} from '@users/_lib/models/user-settings.interface';

export const useIntegrationSettings = (): IUseIntegrationSettingsReturn => {
	const t = useTranslations('user_settings');
	const searchParams = useSearchParams();
	const router = useRouter();
	const pathname = usePathname();
	const {settings: websiteSettings} = useWebsiteSettings();
	const [loading, setLoading] = useState(false);
	const {setErrors, resetErrors} = useError();
	const code = searchParams.get('code');
	const error = searchParams.get('error');
	const errorDescription = searchParams.get('error_description');
	const isMicrosoftOAuthHandled = searchParams.get('microsoft_auth_handled') === '1';

	const handleMicrosoftAuth = async (code: string): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await kbFetch(USER_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGIN'}), {
				method: 'PUT',
				payload: {code}
			});
			showSuccessToast({message: t('account_connected_successfully')});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CURRENT_USER_APIS.ME]
			});
		} catch (err) {
			setErrors(err as Errors);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (code) {
			if (isMicrosoftOAuthHandled) return;
			handleMicrosoftAuth(code);
			const params = new URLSearchParams(searchParams.toString());
			params.set('microsoft_auth_handled', '1');
			const queryString = params.toString();
			router.replace(queryString ? `${pathname}?${queryString}` : pathname);

			return;
		}

		if (error) {
			showDangerToast({message: t('error_while_logging_in_to_microsoft')});
			const params = new URLSearchParams(searchParams.toString());
			params.delete('error');
			params.delete('error_description');
			const queryString = params.toString();
			router.replace(queryString ? `${pathname}?${queryString}` : pathname);
		}
	}, [code, error, errorDescription, isMicrosoftOAuthHandled, pathname, router, searchParams, handleMicrosoftAuth]);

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
			await kbFetch(USER_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGOUT'}), {
				method: 'PUT'
			});
			showSuccessToast({message: t('account_disconnected_successfully')});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CURRENT_USER_APIS.ME]
			});
		} catch (err) {
			setErrors(err as Errors);
		} finally {
			setLoading(false);
		}
	};

	return {
		loading,
		redirectToMicrosoftLogin,
		revokeMicrosoftAuth
	};
};
