export const COURSE_APIS = {
	LIST: ({queryString}: {queryString?: string} = {}): string => `/courses${queryString ? `?${queryString}` : ''}`,
	DELETE: ({courseId, isRestore}: {courseId: string; isRestore: boolean}): string =>
		`/courses/${courseId}?_restore=${isRestore}`
};
