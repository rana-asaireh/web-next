'use client';

import {Errors} from '@bloovo/web-core/models';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {ILoginActivityResponse} from '@users/_lib/models/account-settings.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';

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
	const {userFullData} = useCurrentUserContext();
	const params = new URLSearchParams(queryString);
	const page = params.get('page') || '1';
	const urlParams = new URLSearchParams(queryString);
	urlParams.set('page', page.toString());
	urlParams.set('sort', 'created_at:-1');
	const url = userFullData?._id ? `/users/${userFullData._id}/user-session?${urlParams.toString()}` : null;
	const revalidateUrl = `${ACCOUNT_SETTINGS_APIS.GET_LOGIN_ACTIVITY_REVALIDATE_URL({userId: userFullData!._id})}?${urlParams.toString()}`;
	const {data, error, isLoading} = useKbFetch<ILoginActivityResponse>({
		url: url || '',
		shouldHitApi: !!url
	});

	return {
		data,
		error,
		isLoading,
		revalidateUrl
	};
};
