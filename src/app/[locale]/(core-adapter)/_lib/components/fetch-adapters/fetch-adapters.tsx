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
		let isHandlingSessionError = false;

		setGlobalErrorHandler(
			async ({
				fetchUrl,
				fetchOptions,
				errorData,
				apiPrefix,
				url
			}: IGlobalErrorHandlerParams): Promise<never> => {
				// eslint-disable-next-line no-console
				console.log(
					'error appear =>',
					{errorData},
					{url},
					{fetchUrl},
					{fetchOptions},
					{apiPrefix}
				);

				const {
					status,
					status_code,
					message: errMessage
				} = (errorData as IErrorDataResponse) || {};
				const statusCode = status_code || status;
				const message = errMessage || t('api_error');
				const isGeneralError = GENERAL_ERRORS.includes(
					message as string
				);

				// 1. Handle Blob responses (e.g., file downloads returning errors)
				if (errorData instanceof Blob) {
					await handleBlobErrorResponse({errorData, t});
				}
				// 2. Handle offline errors
				else if (!navigator.onLine) {
					showDangerToast({
						message: t('offline_error')
					});

					return Promise.reject(errorData);
				}
				// 3. Handle unauthorized (401)
				else if (
					statusCode === HttpResponseStatus.NOT_AUTHORIZED &&
					!apiPrefix
				) {
					return await handleUnauthorizedResponse({
						fetchUrl,
						fetchOptions
					});
				}
				// 4. Handle session/authentication related errors
				else if (isGeneralError) {
					if (isHandlingSessionError) {
						return Promise.reject(errorData);
					}
					isHandlingSessionError = true;

					await handleSessionError({
						message: message as string,
						router,
						pathname,
						t
					});

					return Promise.reject(errorData);
				}
				// 5. Handle 404 not found
				else if (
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
				else if (
					statusCode === HttpResponseStatus.INPUT_VALIDATION_ERROR
				) {
					const {errors} = convertApiErrorToInputError(
						errorData as IFieldError
					) as Errors;

					return Promise.reject(new Errors({errors}));
				}
				// 7. General fallback API error
				else if (
					statusCode &&
					![
						HttpResponseStatus.INPUT_VALIDATION_ERROR,
						HttpResponseStatus.NOT_FOUND,
						HttpResponseStatus.NOT_AUTHORIZED
					].includes(statusCode) &&
					!isGeneralError
				) {
					showDangerToast({message: message as string});

					return Promise.reject(errorData);
				}

				// 8. (Failsafe for TypeScript) — should never actually run
				return Promise.reject(errorData);
			}
		);
	}, [router]);

	return <>{children}</>;
};

export default FetchAdapters;
