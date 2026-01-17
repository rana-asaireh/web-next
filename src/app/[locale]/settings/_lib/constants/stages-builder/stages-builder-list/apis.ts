export const STAGES_BUILDER_APIS = {
	GET_ALL_STAGES: '/application-stages',
	UPDATE_ORDER: (id: string, order: number): string => `/application-stages/${id}/reorder/${order}`,
	DELETE: (id: string, restore?: boolean): string =>
		`/application-stages/${id}${restore ? '?_restore=' + restore : ''}`
};
