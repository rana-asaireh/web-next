import {API_LINKS} from '@auth/_lib/constants/apis';

export const ERROR_EXCEPTION_API_PATHS = [API_LINKS.CONFIRM_CANDIDATE];

export const FETCH_API_INTERCEPTOR_PREFIX = '/be-api';

export const FETCH_API_INTERCEPTOR_LINK = `${process.env.NEXT_PUBLIC_FRONTEND_ENV}${FETCH_API_INTERCEPTOR_PREFIX}`;
