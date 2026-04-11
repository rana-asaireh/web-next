/**
 * Returns the Mantine background color token for a recruiter gradient bar segment by index.
 */
export const getRecruiterBarBgColor = ({index}: {index: number}): string => {
	const shade = Math.max(6 - index, 3);

	return `primary.${shade}`;
};

/**
 * Returns the text color for a recruiter bar segment — white on dark segments, dark on light segments.
 */
export const getRecruiterBarTextColor = ({index}: {index: number}): string => (index === 0 ? 'white' : 'dark.8');
