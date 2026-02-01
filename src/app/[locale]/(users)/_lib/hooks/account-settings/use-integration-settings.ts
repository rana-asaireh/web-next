'use client';

import {useState, useEffect, useCallback} from 'react';
import {useSearchParams, useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {mutate} from 'swr';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {AUTH_URL} from '@users/_lib/constants/constants';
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
				router.replace(queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname);
			} catch (_error) {
				// Error handled by toast
			} finally {
				setLoading(false);
			}
		},
		[searchParams, router, t]
	);

	useEffect(() => {
		const code = searchParams.get('code');
		const error = searchParams.get('error');
		const errorDescription = searchParams.get('error_description');
		if (code) {
			handleMicrosoftAuth(code);
		} else if (error) {
			showDangerToast({message: errorDescription || error || t('error_while_logging_in_to_microsoft')});
			// Clean up query params
			const params = new URLSearchParams(searchParams.toString());
			params.delete('error');
			params.delete('error_description');
			const queryString = params.toString();
			router.replace(queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname);
		}
	}, [searchParams, handleMicrosoftAuth, t, router]);

	const redirectToMicrosoftLogin = () => {
		const requiredFields = websiteSettings?.microsoft_settings?.required_fields as
			| {
					client_id?: string;
					scope?: string;
			  }
			| undefined;
		if (!requiredFields) return;
		router.push(AUTH_URL);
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
