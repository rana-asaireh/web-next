'use client';

import {ReactNode, useEffect, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {
	handleBlobErrorResponse,
	handleSessionError,
	handleUnauthorizedResponse
} from '@core-adapter/_lib/utils/fetch-adapters';
import {setGlobalErrorHandler, showDangerToast} from '@bloovo/web-core/utils';
import {Errors, HttpResponseStatus} from '@bloovo/web-core/models';
import {IErrorDataResponse, IGlobalErrorHandlerParams} from '@core-adapter/_lib/model/fetch.interface';
import {convertApiErrorToInputError} from '@errors/_lib/utils/general';
import {IFieldError} from '@errors/_lib/model/general';
import {useTranslations} from 'next-intl';
import {GENERAL_ERRORS} from '@errors/_lib/constants/constants';
import PageLoading from '@locale/loading';
import {MantineProvider} from '@mantine/core';

/**
 * Global Fetch Error Adapter
 * Centralized handler for API fetch failures and response errors.
 */
const FetchAdapters = ({children}: {children: ReactNode}): ReactNode => {
	const t = useTranslations('others');
	const router = useRouter();
	const pathname = usePathname();
	const [ready, setReady] = useState(false);

	useEffect(() => {
		let isHandlingSessionError = false;

		setGlobalErrorHandler(
			async ({fetchUrl, fetchOptions, errorData, apiPrefix}: IGlobalErrorHandlerParams): Promise<never> => {
				const {status, status_code, message: errMessage} = (errorData as IErrorDataResponse) || {};
				const statusCode = status_code || status;
				const message = errMessage || t('api_error');
				const isGeneralError = GENERAL_ERRORS.includes(message as string);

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
				else if (statusCode === HttpResponseStatus.NOT_AUTHORIZED && !apiPrefix) {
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
				// 5. Handle structured validation errors
				else if (statusCode === HttpResponseStatus.INPUT_VALIDATION_ERROR) {
					const {errors} = convertApiErrorToInputError(errorData as IFieldError) as Errors;

					return Promise.reject(new Errors({errors}));
				}
				// 6. handle forced logout for specific status code (e.g., 419)
				else if (statusCode === HttpResponseStatus.FORCED_LOGOUT) {
					await handleSessionError({
						message: message as string,
						router,
						pathname,
						t
					});
				}

				// 7. General fallback API error
				else if (
					statusCode &&
					![HttpResponseStatus.INPUT_VALIDATION_ERROR, HttpResponseStatus.NOT_AUTHORIZED].includes(
						statusCode
					) &&
					!isGeneralError
				) {
					showDangerToast({message: message as string});

					return Promise.reject(errorData);
				}

				// 8. (Failsafe for TypeScript) — should never actually run
				return Promise.reject(errorData);
			}
		);
		setReady(true);
	}, [router]);

	if (!ready) {
		return (
			<MantineProvider>
				<PageLoading />
			</MantineProvider>
		);
	}

	return <>{children}</>;
};

export default FetchAdapters;
