import {useFormContext, useWatch} from 'react-hook-form';
import {useSearchParams} from 'next/navigation';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	ICandidateRecentRegistrationHit,
	IUseDashboardCandidateAnalyticsRecentRegistrations
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {resolveCandidateAnalyticsParams} from '@dashboard/_lib/utils/dashboard-candidate-analytics';
import {cloneSearchParams} from '@core-adapter/_lib/utils/general';
import useInfiniteScrollData from '@core-adapter/_lib/hooks/use-infinite-scroll-data';

export const useDashboardCandidateAnalyticsRecentRegistrations =
	(): IUseDashboardCandidateAnalyticsRecentRegistrations => {
		const searchParams = useSearchParams();
		const {control} = useFormContext<IDashboardFormData>();
		const filters = useWatch({
			control,
			name: [
				'recent_reg_education',
				'recent_reg_date_from',
				'recent_reg_date_to',
				'recent_reg_nationality',
				'recent_reg_country',
				'recent_reg_city'
			]
		});

		const queryString = convertSearchParamsToQueryString({
			searchParams: resolveCandidateAnalyticsParams({
				searchParams: cloneSearchParams({searchParams}),
				isRecentReg: true,
				recent_reg_filters: filters
			})
		});

		const {paginatedData, isLoadingPaginatedData, isInitialLoading, loadMoreData} =
			useInfiniteScrollData<ICandidateRecentRegistrationHit>({
				api: `${API_LINKS.CANDIDATE_ANALYTICS_RECENT_REGISTRATIONS}${queryString}`,
				pageLimit: 20
			});

		const users = paginatedData?.docs ?? [];
		const hasNextPage = (paginatedData?.page ?? 1) < (paginatedData?.totalPages ?? 1);

		return {
			users,
			isLoading: isInitialLoading,
			isLoadingPaginatedData,
			hasNextPage,
			loadNextPage: loadMoreData
		};
	};

export default useDashboardCandidateAnalyticsRecentRegistrations;
