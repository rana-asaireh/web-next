/**
 * Converts a Mantine color token string (e.g. "primary.4" or "pink.6")
 * into a CSS custom property value for use on SVG/Icon color props.
 */
export const buildMantineIconColor = ({iconColor}: {iconColor: string}): string => {
	const [colorName, shade] = iconColor.split('.');

	return `var(--mantine-color-${colorName}-${shade || '6'})`;
};
