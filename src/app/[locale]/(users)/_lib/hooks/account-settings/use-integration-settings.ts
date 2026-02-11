'use client';

import {useTransition, useEffect} from 'react';
import {useSearchParams, useRouter, usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {INTEGRATION_URLS} from '@users/_lib/constants/integration.constant';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const useIntegrationSettings = (): {
	loading: boolean;
	error: Errors | null;
	redirectToMicrosoftLogin: () => void;
	revokeMicrosoftAuth: () => Promise<void>;
	user: IUserFullData;
	websiteSettings: IWebsiteSettings;
} => {
	const t = useTranslations('user_settings');
	const searchParams = useSearchParams();
	const router = useRouter();
	const pathname = usePathname();
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData} = useCurrentUserContext();
	const [isPending, startTransition] = useTransition();
	const {error, setErrors, resetErrors} = useError();

	const runAsTransition = (fn: () => Promise<void>): Promise<void> =>
		new Promise<void>((resolve, reject) => {
			startTransition(() => {
				fn()
					.then(resolve)
					.catch((err) => reject(err));
			});
		});
	useEffect(() => {
		// Extract OAuth callback parameters from URL: Microsoft redirects back with 'code' on success
		// or 'error'/'error_description' on failure after user authorizes/denies the app
		const code = searchParams.get('code');
		const error = searchParams.get('error');
		const errorDescription = searchParams.get('error_description');
		if (code) {
			const handleMicrosoftAuth = async (authCode: string) => {
				resetErrors();

				await runAsTransition(async () => {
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
						throw err;
					}
				});
			};
			handleMicrosoftAuth(code);
		} else if (error) {
			const errorMessage = errorDescription || error || t('error_while_logging_in_to_microsoft');
			showDangerToast({message: errorMessage});
		}
	}, [searchParams, router, t, pathname]);

	const redirectToMicrosoftLogin = () => {
		const requiredFields = websiteSettings?.microsoft_settings?.required_fields as
			| {
					client_id?: string;
					scope?: string;
			  }
			| undefined;
		if (!requiredFields || !requiredFields.client_id || !requiredFields.scope) return;
		// Use current pathname for redirect_uri to match what's registered in Azure AD
		// Note: For external OAuth redirects, we must use window.location.href as Next.js router only works for internal routes
		const origin = typeof window !== 'undefined' ? window.location.origin : '';
		const redirectUri = origin + pathname;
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

		await runAsTransition(async () => {
			try {
				await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_MICROSOFT_AUTH({action: 'LOGOUT'}), {
					method: 'PUT',
					payload: {}
				});
				showSuccessToast({message: t('account_disconnected_successfully')});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [CURRENT_USER_APIS.ME]
				});
			} catch (err) {
				setErrors(err as Errors);
				throw err;
			}
		});
	};

	return {
		loading: isPending,
		error,
		redirectToMicrosoftLogin,
		revokeMicrosoftAuth,
		user: userFullData!,
		websiteSettings: websiteSettings!
	};
};
