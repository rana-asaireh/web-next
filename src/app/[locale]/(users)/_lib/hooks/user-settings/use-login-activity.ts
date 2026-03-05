'use client';

import {Errors} from '@bloovo/web-core/models';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {USER_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {ILoginActivityResponse} from '@users/_lib/models/user-settings.interface';

export const useLoginActivity = ({
	queryString
}: {
	queryString: string;
}): {
	data: ILoginActivityResponse | undefined;
	error: Errors | null;
	isLoading: boolean;
	revalidateUrl: string;
} => {
	const params = new URLSearchParams(queryString);
	const page = params.get('page') || '1';
	const urlParams = new URLSearchParams(queryString);
	urlParams.set('page', page.toString());
	urlParams.set('sort', 'created_at:-1');
	const url = `/users/user-session?${urlParams.toString()}`;
	const revalidateUrl = `${USER_SETTINGS_APIS.GET_LOGIN_ACTIVITY_REVALIDATE_URL}?${urlParams.toString()}`;
	const {data, error, isLoading} = useKbFetch<ILoginActivityResponse>({
		url,
		shouldHitApi: true
	});

	return {
		data,
		error,
		isLoading,
		revalidateUrl
	};
};
