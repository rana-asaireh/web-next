export const STAGES_BUILDER_APIS = {
	GET_LIST: (queryString: string): string => `/application-stages?${queryString}`,
	UPDATE_ORDER: (id: string, order: number): string => `/application-stages/${id}/reorder/${order}`,
	DELETE: (id: string, restore = false): string => `/application-stages/${id}?_restore=${restore}`
};
