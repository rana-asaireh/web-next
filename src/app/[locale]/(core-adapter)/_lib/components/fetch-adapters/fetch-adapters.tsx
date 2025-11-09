'use client';

import React, {ReactNode, useEffect} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {isErrorExceptionApiPath} from '@errors/_lib/utils/general';
import {
	handleBlobErrorResponse,
	handleSessionError,
	handleUnauthorizedResponse,
	redirectToErrorPage
} from '@core-adapter/_lib/utils/fetch-adapters';
import {
	isClient,
	setGlobalErrorHandler,
	showDangerToast
} from '@bloovo/web-core/utils';
import {Errors, HttpResponseStatus} from '@bloovo/web-core/models';
import {removeUserCookie} from '@auth/_lib/utils/authorization-managment';
import {
	IErrorDataResponse,
	IGlobalErrorHandlerParams
} from '@core-adapter/_lib/model/fetch.interface';
import {convertApiErrorToInputError} from '@errors/_lib/utils/general';
import {IFieldError} from '@errors/_lib/model/general';
import {useTranslations} from 'next-intl';
import {GENERAL_ERRORS} from '@errors/_lib/constants/constants';

/**
 * Global Fetch Error Adapter
 * Centralized handler for API fetch failures and response errors.
 */
const FetchAdapters = ({children}: {children: ReactNode}): ReactNode => {
	const t = useTranslations('others');
	const router = useRouter();
	const pathname = usePathname();

	useEffect(() => {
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

					const {
						status,
						status_code,
						message: errMessage
					} = (errorData as IErrorDataResponse) || {};
					const statusCode = status_code || status;
					message = errMessage || t('api_error');

					// 1. Handle Blob responses (e.g., file downloads returning errors)
					if (errorData instanceof Blob) {
						message = await handleBlobErrorResponse({errorData, t});
						if (shouldShowError(message)) {
							showDangerToast({message});
						}

						return Promise.reject(errorData);
					}

					// 2. Handle offline errors
					if ((errorData as Error)?.message === 'offline_error') {
						showDangerToast({
							message: t('offline_error')
						});

						return Promise.reject(new Error('Offline'));
					}

					// 3. Handle unauthorized (401)
					if (
						statusCode === HttpResponseStatus.NOT_AUTHORIZED &&
						!apiPrefix
					) {
						return handleUnauthorizedResponse({
							fetchUrl,
							fetchOptions
						}) as Promise<never>;
					}

					// 4. Handle session/authentication related errors
					const isGeneralError = GENERAL_ERRORS.includes(
						message as string
					);
					if (isGeneralError) {
						if (isHandlingSessionError)
							return Promise.reject(errorData);
						isHandlingSessionError = true;

						showDangerToast({
							message: t(message as string) || t('api_error')
						});

						setTimeout(async () => {
							await handleSessionError({
								message: message as string,
								router,
								pathname,
								removeUserCookieFn: removeUserCookie
							});
						}, 1500);

						return Promise.reject(errorData);
					}

					// 5. Handle 404 not found
					if (
						statusCode === HttpResponseStatus.NOT_FOUND &&
						isClient &&
						!isErrorExceptionApiPath({pathname: url})
					) {
						redirectToErrorPage({
							errorData: errorData as {statusCode: number},
							url
						});

						return Promise.reject(errorData);
					}

					// 6. Handle structured validation errors
					if (
						statusCode === HttpResponseStatus.INPUT_VALIDATION_ERROR
					) {
						const {errors} = convertApiErrorToInputError(
							errorData as IFieldError
						) as Errors;

						return Promise.reject(new Errors({errors}));
					}

					// 7. General fallback API error
					if (shouldShowError(message as string)) {
						showDangerToast({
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
