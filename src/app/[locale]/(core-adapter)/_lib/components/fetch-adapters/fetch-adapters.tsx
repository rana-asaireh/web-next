'use client';

import React, {ReactNode, useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {isErrorExceptionApiPath} from '@errors/_lib/utils/general';
import {
	handleUnauthorizedResponse,
	redirectToErrorPage
} from '@core-adapter/_lib/utils/fetch-adapters';
import {
	isClient,
	setGlobalErrorHandler,
	showDangerToast,
	showWarningToast
} from '@bloovo/web-core/utils';
import {Errors, HttpResponseStatus} from '@bloovo/web-core/models';
import {
	logout,
	removeUserCookie
} from '@auth/_lib/utils/authorization-managment';
import {
	IErrorDataResponse,
	IGlobalErrorHandlerParams
} from '@core-adapter/_lib/model/fetch.interface';
import {convertApiErrorToInputError} from '@errors/_lib/utils/general';
import {IFieldError} from '@errors/_lib/model/general';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {removeUserDataFromStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';

const FetchAdapters = ({children}: {children: ReactNode}): ReactNode => {
	const router = useRouter();

	useEffect(() => {
		// Prevent duplicate toasts for the same message within a short time window
		const showErrors = new Map<string, number>();
		const DEDUPLICATION_WINDOW = 5000;

		const shouldShowError = (message: string): boolean => {
			const now = Date.now();
			const lastShown = showErrors.get(message);
			if (lastShown && now - lastShown < DEDUPLICATION_WINDOW)
				return false;
			showErrors.set(message, now);

			return true;
		};

		// Used to prevent repeated session redirects when multiple requests fail
		let isHandlingSessionError = false;

		setGlobalErrorHandler(
			async ({
				fetchUrl,
				fetchOptions,
				errorData,
				apiPrefix,
				url
			}: IGlobalErrorHandlerParams): Promise<never> => {
				try {
					let message: string | string[];
					let title: string | undefined;

					// 1. Handle Blob responses (e.g., file downloads returning errors)
					if (errorData instanceof Blob) {
						try {
							const text = await errorData.text();
							const parsed = JSON.parse(text) as {
								message?: string;
								title?: string;
							};
							message = parsed?.message ?? 'others.api_error';
							title = parsed?.title;
						} catch {
							message = 'others.api_error';
						}

						if (shouldShowError(message)) {
							showDangerToast({title: title || 'Error', message});
						}

						return Promise.reject(errorData);
					}

					// 2. Handle offline errors (no network)
					if (!navigator.onLine) {
						showWarningToast({
							title: 'Network Error',
							message: 'others.offline_error'
						});

						return Promise.reject(new Error('Offline'));
					}

					const {
						status,
						status_code,
						title: errTitle,
						message: errMessage
					} = (errorData as IErrorDataResponse) || {};
					const statusCode = status_code || status;
					message = errMessage || 'others.api_error';
					title = errTitle;

					// 3. Handle unauthorized responses (401) by attempting token refresh
					if (
						statusCode === HttpResponseStatus.NOT_AUTHORIZED &&
						!apiPrefix
					) {
						return handleUnauthorizedResponse({
							fetchUrl,
							fetchOptions
						}) as Promise<never>;
					}

					// 4. Handle 404 errors by redirecting to error page
					if (
						statusCode === HttpResponseStatus.NOT_FOUND &&
						isClient &&
						!isErrorExceptionApiPath({pathname: url})
					) {
						redirectToErrorPage({
							errorData: errorData as {
								statusCode: number;
							},
							url
						});

						return Promise.reject(errorData);
					}

					// 5. Handle inactive or deleted users
					const inactiveUser =
						statusCode === HttpResponseStatus.INACTIVE_USER;
					const deletedUser =
						statusCode === HttpResponseStatus.DELETED_USER;
					if (deletedUser || inactiveUser) {
						showDangerToast({title, message});
						if (inactiveUser) await logout();

						return Promise.reject(errorData);
					}

					// 6. Handle session-related or authentication errors
					const sessionErrors: string[] = [
						'session_interrupted',
						'expired_system',
						'login.needed',
						'user_not_found',
						'account_banned'
					];

					if (sessionErrors.includes(message as string)) {
						if (isHandlingSessionError)
							return Promise.reject(errorData);
						isHandlingSessionError = true;

						sessionStorage.setItem(
							'routeToRedirect',
							`${window.location.pathname}${window.location.search}`
						);

						await removeUserCookie();
						removeUserDataFromStorage();
						window.addEventListener('unload', () =>
							clearGlobalSwrCache()
						);

						const params = new URLSearchParams();
						if (message === 'session_interrupted')
							params.set('isSessionInterrupted', 'true');
						if (message === 'account_banned')
							params.set('isAccountBanned', 'true');

						router.push(`${ROUTES.LOGIN}?${params.toString()}`);

						return Promise.reject(errorData);
					}

					// 7. Handle structured validation errors (Zod-like or backend validation errors)
					if (
						statusCode === HttpResponseStatus.INPUT_VALIDATION_ERROR
					) {
						const {errors} = convertApiErrorToInputError(
							errorData as IFieldError
						) as Errors;

						return Promise.reject(new Errors({errors}));
					}

					// 8. Handle validation errors returned as arrays
					if (Array.isArray(message)) {
						const joined = message
							.map((m) => (m as string) ?? '')
							.join('<br />');
						if (shouldShowError(joined)) {
							showDangerToast({
								title: title || 'Validation Error',
								message: joined
							});
						}

						return Promise.reject(new Errors({errors: message}));
					}

					// 9. Handle general fallback API errors
					if (shouldShowError(message as string)) {
						showDangerToast({
							title: title || 'Error',
							message: message as string
						});
					}

					return Promise.reject(errorData);
				} catch (err) {
					return Promise.reject(err);
				}
			}
		);
	}, [router]);

	return <>{children}</>;
};

export default FetchAdapters;
