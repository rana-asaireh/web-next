import {useMediaQuery} from '@mantine/hooks';
import {SCREEN_BREAK_POINTS_NUMBERS} from '@core/ui/theme/constants';

export const useScreen = (): {
	isXsSmallScreen?: boolean;
	isSmallScreen?: boolean;
	isMediumScreen?: boolean;
	isXXLScreen?: boolean;
} => {
	const isXsSmallScreen = !!useMediaQuery(
		`(max-width: ${SCREEN_BREAK_POINTS_NUMBERS.xs - 1}px)`
	);
	const isSmallScreen = !!useMediaQuery(
		`(max-width: ${SCREEN_BREAK_POINTS_NUMBERS.sm - 1}px)`
	);
	const isMediumScreen = !!useMediaQuery(
		`(max-width: ${SCREEN_BREAK_POINTS_NUMBERS.md - 1}px)`
	);
	const isXXLScreen = !!useMediaQuery(
		`(max-width: ${SCREEN_BREAK_POINTS_NUMBERS.xxl}px)`
	);

	return {
		isXsSmallScreen,
		isSmallScreen,
		isMediumScreen,
		isXXLScreen
	};
};
