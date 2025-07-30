import {useScreen} from '@bloovo/web-core/hooks';

export const usePublicJobsList = (): {slidesToScroll: number} => {
	const {isSmallScreen, isMediumScreen} = useScreen();
	const slidesToScroll = isSmallScreen ? 1 : isMediumScreen ? 2 : 3;

	return {
		slidesToScroll
	};
};
