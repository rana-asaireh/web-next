'use client';

import {useState, useEffect, useCallback} from 'react';
import {useSearchParams, useRouter, usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {mutate} from 'swr';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const useIntegrationSettings = (): {
	loading: boolean;
	redirectToMicrosoftLogin: () => void;
	revokeMicrosoftAuth: () => Promise<void>;
	user: IUserFullData | undefined;
	websiteSettings: ReturnType<typeof useWebsiteSettings>['settings'];
} => {
	const t = useTranslations('account_settings');
	const searchParams = useSearchParams();
	const router = useRouter();
	const pathname = usePathname();
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData} = useCurrentUserContext();
	const [loading, setLoading] = useState(false);
	const handleMicrosoftAuth = useCallback(
		async (code: string) => {
			setLoading(true);
			try {
				await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGIN'}), {
					method: 'PUT',
					payload: {code}
				});
				showSuccessToast({message: t('account_connected_successfully')});
				await mutate(CURRENT_USER_APIS.ME);
				// Clean up query params
				const params = new URLSearchParams(searchParams.toString());
				params.delete('code');
				params.delete('session_state');
				const queryString = params.toString();
				router.replace(queryString ? `${pathname}?${queryString}` : pathname);
			} catch (_error) {
				// Error handled by toast
			} finally {
				setLoading(false);
			}
		},
		[searchParams, router, t, pathname]
	);
	useEffect(() => {
		const code = searchParams.get('code');
		const error = searchParams.get('error');
		const errorDescription = searchParams.get('error_description');
		if (code) {
			handleMicrosoftAuth(code);
		} else if (error) {
			// Show error toast and stay on the page (don't redirect)
			// This matches the old Angular behavior where error params remain in URL
			// The error params (error, error_description, error_subcode, state) should remain in the URL
			const errorMessage = errorDescription || error || t('error_while_logging_in_to_microsoft');
			showDangerToast({message: errorMessage});
			// Don't redirect - stay on the current page with error params, matching old Angular behavior
		}
	}, [searchParams, handleMicrosoftAuth, t]);

	const redirectToMicrosoftLogin = () => {
		const requiredFields = websiteSettings?.microsoft_settings?.required_fields as
			| {
					client_id?: string;
					scope?: string;
			  }
			| undefined;
		if (!requiredFields || !requiredFields.client_id || !requiredFields.scope) return;
		// Use current pathname for redirect_uri to match what's registered in Azure AD
		// This matches the old Angular behavior: window.location.origin + window.location.pathname
		// Note: For external OAuth redirects, we must use window.location.href as Next.js router only works for internal routes
		const origin = typeof window !== 'undefined' ? window.location.origin : '';
		const redirectUri = origin + pathname;
		const auth_url = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${encodeURIComponent(requiredFields.client_id || '')}&scope=${encodeURIComponent(requiredFields.scope || '')}&redirect_uri=${encodeURIComponent(redirectUri)}&client-request-id=36d95f04-0dd6-4971-b331-55f9c69a6ccf&response_mode=query&response_type=code&x-client-SKU=msal.js.browser&x-client-VER=2.16.1&x-client-OS=&x-client-CPU=&client_info=1&code_challenge=TMl5OOHRzL0cqLwoIO1LPHf_ke5ISqtFMhpdhLJ8Kpw&code_challenge_method=S256&nonce=4380f20e-44ce-47ec-850d-41f8059b332b&state=eyJpZCI6IjJhNWY0MTYyLTQ1NTctNDVmMC05NjVlLWExMmU4NmY0ZDM1OCIsIm1ldGEiOnsiaW50ZXJhY3Rpb25UeXBlIjoicmVkaXJlY3QifX0%3D`;
		// External redirect requires window.location.href (router.push doesn't work for external URLs)
		window.location.href = auth_url;
	};
	const revokeMicrosoftAuth = async () => {
		setLoading(true);
		try {
			await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGOUT'}), {
				method: 'PUT',
				payload: {}
			});
			showSuccessToast({message: t('account_disconnected_successfully')});
			await mutate(CURRENT_USER_APIS.ME);
		} catch (_error) {
			// Error handled by toast
		} finally {
			setLoading(false);
		}
	};

	return {
		loading,
		redirectToMicrosoftLogin,
		revokeMicrosoftAuth,
		user: userFullData,
		websiteSettings
	};
};
