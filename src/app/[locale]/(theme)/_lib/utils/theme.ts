import {warningColor} from './theme.constant';
import {
	colorsTuple,
	MantineColorsTuple,
	MantineThemeColors
} from '@mantine/core';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {miscColors} from '@theme/_lib/utils/theme.constant';
import {createColorShade} from '@bloovo/web-core/theme';

/**
 * Get the system theme colors based on website settings.
 * @param {IWebsiteSettings} settings - The website settings.
 * @returns {Partial<MantineThemeColors>} - The system theme colors.
 */
export const getSystemThemeColor = ({
	settings
}: {
	settings: IWebsiteSettings;
}): Partial<MantineThemeColors> => {
	//Update the misc color with website settings
	const miscColorsVariables = [...miscColors];
	miscColorsVariables[5] = settings?.heading_color;
	miscColorsVariables[4] = settings?.text_color;

	// Create color shades for the primary color
	const primaryColors = createColorShade(
		settings?.primary_color
	) as MantineColorsTuple;

	// Create color shades for the secondary color
	const secondaryColors = createColorShade(
		settings?.secondary_color
	) as MantineColorsTuple;

	// Create color shades for the secondary color
	const warningColors = [...createColorShade(warningColor)];
	warningColors[0] = '#fdeed9';
	warningColors[1] = '#fce7ca';

	return {
		primary: primaryColors,
		info: primaryColors,
		secondary: secondaryColors,
		misc: miscColorsVariables as unknown as MantineColorsTuple,
		body: colorsTuple('#f2f3f9'),
		warning: warningColors as unknown as MantineColorsTuple
	};
};
