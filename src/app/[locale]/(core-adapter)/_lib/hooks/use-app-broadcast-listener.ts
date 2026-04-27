import {useRouter} from 'next/navigation';
import {useEffect} from 'react';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {appChannel} from '@core-adapter/_lib/utils/broadcast';

const useAppBroadcastListener = (): void => {
	const router = useRouter();

	useEffect(() => {
		const handleMessage = async ({data}: MessageEvent) => {
			const {type, payload} = data;

			switch (type) {
				case 'auth-change':
					window.location.href = payload?.redirectTo || '/';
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
