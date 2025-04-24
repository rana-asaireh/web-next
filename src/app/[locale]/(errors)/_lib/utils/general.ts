import {ERROR_EXCEPTION_API_PATHS} from '@/core/constants/api.constant';

export const isErrorExceptionApiPath = ({
	pathname
}: {
	pathname: string;
}): boolean =>
	ERROR_EXCEPTION_API_PATHS.some((api) => pathname?.split('?')[0] === api);
