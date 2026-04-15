import {useRouter} from 'next/navigation';
import {useEffect} from 'react';
import {mutate} from 'swr';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {appChannel} from '@core-adapter/_lib/utils/broadcast';
import {redirectToDefaultPage} from '@auth/_lib/utils/routes-management';

const useAppBroadcastListener = (): void => {
	const router = useRouter();

	useEffect(() => {
		const handleMessage = async ({data}: MessageEvent) => {
			const {type, payload} = data;

			switch (type) {
				case 'auth-change':
					await Promise.all([
						mutate(CURRENT_USER_APIS.ME),
						mutate(CURRENT_USER_APIS.CURRENT_USER_COOKIE_DATA)
					]);

					if (payload.userType) {
						//TODO: will replace it when finish refactor default page
						redirectToDefaultPage({
							userType: payload.userType,
							router,
							withLocale: false
						});

						return;
					}
					router.replace(payload?.redirectTo ?? '/');
					break;

				case 'locale-change': {
					const newRoute = `/${payload.newLocale}${excludeLocaleFromPath({
						pathname: location.pathname
					})}`;
					router.replace(newRoute);
					break;
				}
			}
		};

		appChannel.onmessage = handleMessage;

		return () => {
			appChannel.onmessage = null;
		};
	}, [router]);
};

export default useAppBroadcastListener;
