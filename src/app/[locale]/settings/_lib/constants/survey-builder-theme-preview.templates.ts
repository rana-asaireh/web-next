export const getSurveyBuilderThemePreviewVariables = ({
	companyName,
	logoUrl
}: {
	companyName: string;
	logoUrl: string;
}): {logo: string; company_name: string} => ({
	logo: `<img src="${logoUrl}" alt="logo" style="width: 100px; height: 60px;"/>`,
	company_name: `<span>${companyName}</span>`
});

/**
 * Replaces template variables in HTML content using the variables object.
 * Uses the same pattern as useDynamicHtml but as a pure function.
 */
export const replaceTemplateVariables = (template: string, variables: {logo: string; company_name: string}): string => {
	if (!template) return '';

	return template.replace(/\$\{(\w+)\}/g, (_match, variableName) => {
		const value = variables[variableName as keyof typeof variables];

		return String(value ?? '');
	});
};
