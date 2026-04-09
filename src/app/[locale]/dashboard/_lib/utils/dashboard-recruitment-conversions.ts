/**
 * Returns the CSS background color for a recruiter gradient bar segment by index.
 * Mirrors the funnel bar gradient logic (primary palette, darkest first).
 */
export const getRecruiterBarBgColor = ({index}: {index: number}): string => {
	const shade = Math.max(6 - index, 3);

	return `var(--mantine-color-primary-${shade})`;
};

/**
 * Returns the CSS text color for a recruiter gradient bar segment by index.
 */
export const getRecruiterBarTextColor = ({index}: {index: number}): string =>
	index === 0 ? 'var(--mantine-color-white)' : 'var(--mantine-color-dark-8)';
