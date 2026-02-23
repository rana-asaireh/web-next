'use client';

import {useState, useEffect} from 'react';
import {useSearchParams, useRouter, usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {INTEGRATION_URLS} from '@users/_lib/constants/integration.constant';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IUseIntegrationSettingsReturn} from '@users/_lib/models/account-settings.interface';

export const useIntegrationSettings = (): IUseIntegrationSettingsReturn => {
	const t = useTranslations('user_settings');
	const searchParams = useSearchParams();
	const router = useRouter();
	const pathname = usePathname();
	const {settings: websiteSettings} = useWebsiteSettings();
	const [loading, setLoading] = useState(false);
	const {setErrors, resetErrors} = useError();
	// Extract OAuth callback parameters from URL: Microsoft redirects back with 'code' on success
	// or 'error'/'error_description' on failure after user authorizes/denies the app
	const code = searchParams.get('code');
	const error = searchParams.get('error');
	const errorDescription = searchParams.get('error_description');

	const handleMicrosoftAuth = async (authCode: string) => {
		resetErrors();
		setLoading(true);
		try {
			await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGIN'}), {
				method: 'PUT',
				payload: {code: authCode}
			});
			showSuccessToast({message: t('account_connected_successfully')});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CURRENT_USER_APIS.ME]
			});
			// Clean up query params: Remove OAuth callback parameters (code, session_state) from URL
			// after successful authentication to prevent re-processing on page refresh/navigation
			const params = new URLSearchParams(searchParams.toString());
			params.delete('code');
			params.delete('session_state');
			const queryString = params.toString();
			router.replace(queryString ? `${pathname}?${queryString}` : pathname);
		} catch (err) {
			setErrors(err as Errors);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		code
			? handleMicrosoftAuth(code)
			: error &&
				showDangerToast({message: errorDescription || error || t('error_while_logging_in_to_microsoft')});
	}, [code, error, errorDescription, handleMicrosoftAuth, t]);

	const redirectToMicrosoftLogin = () => {
		const requiredFields = websiteSettings?.microsoft_settings?.required_fields as
			| {
					client_id?: string;
					scope?: string;
			  }
			| undefined;
		if (!requiredFields || !requiredFields.client_id || !requiredFields.scope) return;
		// Use current pathname for redirect_uri to match what's registered in Azure AD
		const redirectUri = location.origin + pathname;
		const authUrl = INTEGRATION_URLS.MICROSOFT({
			clientId: requiredFields.client_id,
			scope: requiredFields.scope,
			redirectUri
		});
		// External redirect requires window.location.href (router.push doesn't work for external URLs)
		window.location.href = authUrl;
	};

	const revokeMicrosoftAuth = async () => {
		resetErrors();
		setLoading(true);
		try {
			await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGOUT'}), {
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
