import {PRIMARY_COLOR, warningColors} from './theme.constant';
import {colorsTuple, MantineColorsTuple, MantineThemeColors} from '@mantine/core';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {miscColors} from '@theme/_lib/utils/theme.constant';
import {createColorShade, applyOpacityToColor} from '@bloovo/web-core/theme';

/**
 * Get the system theme colors based on website settings.
 * @param {IWebsiteSettings} settings - The website settings.
 * @returns {Partial<MantineThemeColors>} - The system theme colors.
 */
export const getSystemThemeColor = ({settings}: {settings: IWebsiteSettings}): Partial<MantineThemeColors> => {
	//Update the misc color with website settings
	const miscColorsVariables = [...miscColors];
	miscColorsVariables[5] = settings?.heading_color;
	miscColorsVariables[4] = settings?.text_color;

	// Create color shades for the primary color
	const primaryColors = createColorShade(settings?.primary_color || PRIMARY_COLOR) as MantineColorsTuple;
	const primaryColorsVariables = [...primaryColors];
	primaryColorsVariables[0] = applyOpacityToColor({
		color: settings?.primary_color,
		opacity: 0.2
	});
	primaryColorsVariables[1] = applyOpacityToColor({
		color: settings?.primary_color,
		opacity: 0.1
	});
	primaryColorsVariables[3] = applyOpacityToColor({
		color: settings?.primary_color,
		opacity: 0.3
	});

	// Create color shades for the secondary color
	const secondaryColors = createColorShade(settings?.secondary_color) as MantineColorsTuple;

	return {
		primary: primaryColorsVariables as unknown as MantineColorsTuple,
		info: primaryColors,
		secondary: secondaryColors,
		misc: miscColorsVariables as unknown as MantineColorsTuple,
		body: colorsTuple('#f2f3f9'),
		warning: warningColors(),
		danger: colorsTuple('#fd6b6d'),
		success: colorsTuple('#5bc039')
	};
};
