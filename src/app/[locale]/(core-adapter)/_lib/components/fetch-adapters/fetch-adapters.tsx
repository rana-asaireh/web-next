'use client';

import React, {ReactNode, useEffect} from 'react';
import {isErrorExceptionApiPath} from '@errors/_lib/utils/general';
import {
	handleUnauthorizedResponse,
	redirectToErrorPage
} from '@core-adapter/_lib/utils/fetch-adapters';
import {
	isClient,
	setGlobalErrorHandler,
	showDangerToast
} from '@bloovo/web-core/utils';
import {Errors, HttpResponseStatus} from '@bloovo/web-core/models';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {IErrorDataResponse} from '@core-adapter/_lib/model/fetch.interface';
import {convertApiErrorToInputError} from '@errors/_lib/utils/general';
import {IFieldError} from '@errors/_lib/model/general';

const FetchAdapters = ({children}: {children: ReactNode}): ReactNode => {
	useEffect(() => {
		setGlobalErrorHandler(
			async ({fetchUrl, fetchOptions, errorData, apiPrefix, url}) => {
				// Handle different error scenarios based on status codes returned from the API
				const {status, status_code, title, message} =
					(errorData as IErrorDataResponse) || {};

				const statusCode = status_code || status;

				if (
					statusCode === HttpResponseStatus.NOT_AUTHORIZED &&
					!apiPrefix
				) {
					// Handle 401 Unauthorized errors by attempting to refresh the token
					return handleUnauthorizedResponse({fetchUrl, fetchOptions});
				}
				if (
					statusCode === HttpResponseStatus.NOT_FOUND &&
					isClient &&
					!isErrorExceptionApiPath({pathname: url})
				) {
					redirectToErrorPage({errorData, url});
				}
				const inactiveUser =
					statusCode === HttpResponseStatus.INACTIVE_USER;
				const deletedUser =
					statusCode === HttpResponseStatus.DELETED_USER;
				if (deletedUser || inactiveUser) {
					showDangerToast({
						title,
						message
					});
					if (inactiveUser) {
						await logout();
					}
					throw '';
				} else if (
					statusCode === HttpResponseStatus.INPUT_VALIDATION_ERROR
				) {
					const {errors} = convertApiErrorToInputError(
						errorData as IFieldError
					) as Errors;
					if (!errors[0].property) {
						throw errors[0];
					} else {
						throw new Errors({errors});
					}
				} else if (Array.isArray(message)) {
					throw new Errors({errors: message});
				} else {
					throw errorData;
				}
			}
		);
	}, []);

	return <>{children}</>;
};

export default FetchAdapters;
