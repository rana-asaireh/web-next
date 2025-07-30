import {GOOGLE_APP_LINK, IOS_APP_LINK} from '@bloovo/web-core/constants';
import {isClient, isIOSDevice} from '@bloovo/web-core/utils';

const useMobileAppLink = (): {getAppLink: () => void} => {
	const getAppLink = () => {
		if (!isClient) return;
		const appLink = isIOSDevice() ? IOS_APP_LINK : GOOGLE_APP_LINK;
		window.open(appLink, '_blank');
	};

	return {getAppLink};
};

export default useMobileAppLink;
