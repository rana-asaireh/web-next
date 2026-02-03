export const convertToVariablePlaceholder = ({value}: {value: string}): string => {
	const placeholderKey = value
		.trim()
		.toLowerCase()
		.replace(/ /g, '_')
		.replace(/[^أ-يa-zA-Z0-9_]/g, '');

	return `\${${placeholderKey}}`;
};
