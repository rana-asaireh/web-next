import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const FOLDER_ROUTES = {
	FOLDER_LIST: '/folders',
	FOLDER_LIST_WITH_LOCALE: (): string => getRouteWithLocale({route: '/folders'}),
	//TODO: to be updated after refactoring folder details route
	FOLDER_DETAILS: (id: string): string => `/admin/talent-acquisition/folders/folder/${id}`
};
