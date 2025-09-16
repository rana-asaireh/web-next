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
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useRouter} from 'next/navigation';

const FetchAdapters = ({children}: {children: ReactNode}): ReactNode => {
	const {userLightData} = useCurrentUserContext();
	const router = useRouter();
	useEffect(() => {
		setGlobalErrorHandler(
			async ({fetchUrl, fetchOptions, errorData, apiPrefix, url}) => {
				const {statusCode, title, message} = errorData || {};
				if (
					statusCode === HttpResponseStatus.NOT_AUTHORIZED &&
					!apiPrefix
				)
					return handleUnauthorizedResponse({fetchUrl, fetchOptions});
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
					if (inactiveUser && userLightData) {
						const {
							refreshToken,
							_id: userId,
							accessToken
						} = userLightData;
						await logout({
							refreshToken,
							userId,
							accessToken,
							router
						});
					}
					throw '';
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
