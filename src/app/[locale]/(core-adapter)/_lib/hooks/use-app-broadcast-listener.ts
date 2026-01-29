import {useRouter} from 'next/navigation';
import {useEffect} from 'react';
import {mutate} from 'swr';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {appChannel} from '@core-adapter/_lib/utils/broadcast';
import {useAccountTypeSwitching} from '@users/_lib/hooks/use-account-type-switching';
import {useUserDelegation} from '@users/_lib/hooks/use-user-delegation';

const useAppBroadcastListener = (): void => {
	const router = useRouter();
	const {toggleUserAccountType} = useAccountTypeSwitching();
	const {delegateUser} = useUserDelegation();

	useEffect(() => {
		const handleMessage = async ({data}: MessageEvent) => {
			const {type, payload} = data;

			switch (type) {
				case 'auth-change':
					await Promise.all([
						mutate(CURRENT_USER_APIS.ME),
						mutate(CURRENT_USER_APIS.CURRENT_USER_COOKIE_DATA)
					]);
					router.replace(payload?.redirectTo ?? '/');
					break;

				case 'locale-change': {
					const newRoute = `/${payload.newLocale}${excludeLocaleFromPath({
						pathname: location.pathname
					})}`;
					router.replace(newRoute);
					break;
				}

				case 'user-type-change':
					toggleUserAccountType();
					break;

				case 'delegation-change':
					delegateUser({userId: payload?.userId});
					break;
			}
		};

		appChannel.onmessage = handleMessage;

		return () => {
			appChannel.onmessage = null;
		};
	}, [router]);
};

export default useAppBroadcastListener;
