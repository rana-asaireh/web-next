import {useMediaQuery} from '@mantine/hooks';
import {SCREEN_BREAK_POINTS} from '../ui/theme/constants';
import {LineClampBasedOnScreenSize} from '@core/constants/general';

//Determine how many line should be applied to the text depending on user screen.
export const useLineClampBasedOnScreenSize = ({
	breakPoint = SCREEN_BREAK_POINTS.md
}: {
	breakPoint?: string;
}): LineClampBasedOnScreenSize => {
	const isScreenAtOrAboveBreakpoint = useMediaQuery(
		`(min-width: ${breakPoint})`
	);

	return isScreenAtOrAboveBreakpoint
		? LineClampBasedOnScreenSize.TRIM_LINES_TO_ONE
		: LineClampBasedOnScreenSize.NO_LINES_TRIM;
};
