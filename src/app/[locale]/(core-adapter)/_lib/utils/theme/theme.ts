import {MantineColorsTuple, MantineThemeColors} from '@mantine/core';
import {IWebsiteSettings} from '../../model/website-settings.interface';
import {miscColors} from '@core-adapter/_lib/utils/theme/theme.constant';
import {createColorShade} from '@bloovo/web-core/theme';

export const getThemeColor = ({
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

	return {
		primary: primaryColors,
		info: primaryColors,
		secondary: secondaryColors,
		misc: miscColorsVariables as unknown as MantineColorsTuple
	};
};
