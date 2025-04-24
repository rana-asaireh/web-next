import {GOOGLE_APP_LINK, IOS_APP_LINK} from '@/core/constants/general';
import {isClient, isIOSDevice} from '@/core/utils/general';

const useMobileAppLink = (): {getAppLink: () => void} => {
	const getAppLink = () => {
		if (!isClient) return;
		const appLink = isIOSDevice() ? IOS_APP_LINK : GOOGLE_APP_LINK;
		window.open(appLink, '_blank');
	};

	return {getAppLink};
};

export default useMobileAppLink;
