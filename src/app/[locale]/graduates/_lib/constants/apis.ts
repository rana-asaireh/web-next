export const COMPANY_APIS = {
	LIST: ({queryString}: {queryString?: string}): string => `/clients${queryString ? `?${queryString}` : ''}`,
	CREATE: '/clients',
	UPDATE: ({companyId}: {companyId: string}): string => `/clients/${companyId}`,
	DELETE: ({companyId, isRestore}: {companyId: string; isRestore: boolean}): string =>
		`/clients/${companyId}?_restore=${isRestore}`
};

export const COURSE_APIS = {
	SEARCH: ({queryString}: {queryString?: string} = {}): string =>
		`/graduates/courses/search${queryString ? `?${queryString}` : ''}`,
	DELETE: ({courseId, isRestore}: {courseId: string; isRestore: boolean}): string =>
		`/graduates/courses/${courseId}?isRestore=${isRestore}`
};
