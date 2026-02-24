export const COURSE_APIS = {
	SEARCH: ({queryString}: {queryString?: string} = {}): string =>
		`/graduates/courses/search${queryString ? `?${queryString}` : ''}`,
	DELETE: ({courseId, isRestore}: {courseId: string; isRestore: boolean}): string =>
		`/graduates/courses/${courseId}?isRestore=${isRestore}`
};
