import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {JOBS_ROUTES} from '../constants/constants';
import {revalidateByPath} from '@/core/actions/revalidation-actions';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {getRouteFromQueryParamsGlobalState} from '@/core/utils/query-params-global-state';

export const redirectToJobListPage = ({
	router
}: {
	router: AppRouterInstance;
}): void => {
	revalidateByPath({path: JOBS_ROUTES.JOBS_LIST()}).then(() => {
		const cachedRouteQueryParams = getRouteFromQueryParamsGlobalState({
			pagePathname: JOBS_ROUTES.JOBS_LIST()
		});
		router.push(
			`${JOBS_ROUTES.JOBS_LIST()}?${cachedRouteQueryParams?.queryParams}`
		);
	});
};

export const getJobStatusId = ({
	jobStatus,
	statusName
}: {
	jobStatus?: ITranslatedEntity[];
	statusName: string;
}): string | undefined => {
	return jobStatus?.find((item) => {
		return item.name === statusName;
	})?._id;
};
