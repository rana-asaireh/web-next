export const COMPANY_APIS = {
	SEARCH: ({queryString}: {queryString?: string}): string =>
		`/graduates/companies/search${queryString ? `?${queryString}` : ''}`,
	CREATE: '/graduates/companies',
	UPDATE: ({companyId}: {companyId: string}): string => `/graduates/companies/${companyId}`,
	DELETE: ({companyId, isRestore}: {companyId: string; isRestore: boolean}): string =>
		`/graduates/companies/${companyId}?isRestore=${isRestore}`
};

export const COURSE_APIS = {
	SEARCH: ({queryString}: {queryString?: string} = {}): string =>
		`/graduates/courses/search${queryString ? `?${queryString}` : ''}`,
	DELETE: ({courseId, isRestore}: {courseId: string; isRestore: boolean}): string =>
		`/graduates/courses/${courseId}?isRestore=${isRestore}`
};
