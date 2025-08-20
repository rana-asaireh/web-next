import {MantineColorsTuple, MantineThemeColors} from '@mantine/core';
import {IWebsiteSettings} from '../../model/website-settings.interface';
import {miscColors} from '@core-adapter/_lib/utils/theme/theme.constant';

/**
 * Creates a color shade palette from a primary color.
 * @param color - The  color in hex format .
 * @returns An array of color shades in hex format.
 */
export const createColorShade = (color: string): MantineColorsTuple => {
	// Convert hex to RGB
	const hex = color.replace('#', '');
	const r = parseInt(hex.substr(0, 2), 16);
	const g = parseInt(hex.substr(2, 2), 16);
	const b = parseInt(hex.substr(4, 2), 16);

	// Helper to convert RGB back to hex
	const toHex = (r: number, g: number, b: number): string => {
		return (
			'#' +
			[r, g, b]
				.map((x) => {
					const hex = Math.round(
						Math.max(0, Math.min(255, x))
					).toString(16);

					return hex.length === 1 ? '0' + hex : hex;
				})
				.join('')
		);
	};

	// Create shades by mixing with white (lighter) and black (darker)
	const shades: string[] = [];

	for (let i = 0; i < 10; i++) {
		if (i === 5) {
			shades.push(color); // Primary color at index 5
		} else if (i < 5) {
			// Lighter shades: mix with white
			const mix = (5 - i) * 0.15; // 0.6, 0.45, 0.3, 0.15
			shades.push(
				toHex(
					r + (255 - r) * mix,
					g + (255 - g) * mix,
					b + (255 - b) * mix
				)
			);
		} else {
			// Darker shades: mix with black
			const mix = (i - 5) * 0.15; // 0.15, 0.3, 0.45, 0.6
			shades.push(toHex(r * (1 - mix), g * (1 - mix), b * (1 - mix)));
		}
	}

	return shades as unknown as MantineColorsTuple;
};

export const getThemeColor = ({
	settings
}: {
	settings: IWebsiteSettings;
}): Partial<MantineThemeColors> => {
	//Update the misc color with website settings
	const miscColorsVariables = [...miscColors];
	miscColorsVariables[5] = settings?.heading_color;
	miscColorsVariables[4] = settings?.text_color;
	type NewType = MantineColorsTuple;

	// Create color shades for the primary color
	const primaryColors = createColorShade(settings?.primary_color) as NewType;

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
