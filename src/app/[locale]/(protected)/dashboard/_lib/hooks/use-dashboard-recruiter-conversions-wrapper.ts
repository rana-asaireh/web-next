import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {
	IDashboardRecruitmentConversions,
	IUseDashboardRecruiterConversionsWrapperResponse
} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const useDashboardRecruiterConversionsWrapper = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): IUseDashboardRecruiterConversionsWrapperResponse => {
	const page = Number(searchParams?.page) || 1;
	const queryParams = {
		limit: '10',
		page: String(page),
		ignore_min_max: 'true',
		...searchParams
	};
	const recruitmentConversionsParams = new URLSearchParams(queryParams);
	const {data: recruitmentConversionsData, isLoading: isLoadingRecruitmentConversions} =
		useKbFetch<IDashboardRecruitmentConversions>({
			url: `${API_LINKS.RECRUITMENT_CONVERSIONS}?${recruitmentConversionsParams.toString()}`,
			swrOptions: {
				revalidateOnMount: true
			}
		});

	const pages = recruitmentConversionsData?.records?.totalPages || 0;
	const {userLightData, userFullData} = useCurrentUserContext();
	const dashboardPage = getRouteWithLocale({route: DASHBOARD_ROUTES.DASHBOARD(userFullData)});
	const recruiterConversionsPage = DASHBOARD_ROUTES.RECRUITER_CONVERSIONS(userLightData?.type);

	return {
		recruitmentConversionsData,
		isLoadingRecruitmentConversions,
		pages,
		page,
		dashboardPage,
		recruiterConversionsPage,
		recruitmentConversionsParams
	};
};

export default useDashboardRecruiterConversionsWrapper;
