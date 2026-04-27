import {useState, useEffect} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import dayjs from 'dayjs';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';
import {
	ICandidateRecentRegistrationHit,
	ICandidateRecentRegistrationsResponse,
	IUseDashboardCandidateAnalyticsRecentRegistrations
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';

export const useDashboardCandidateAnalyticsRecentRegistrations =
	(): IUseDashboardCandidateAnalyticsRecentRegistrations => {
		const searchParams = useSearchParams();
		const [page, setPage] = useState(1);
		const [accumulatedUsers, setAccumulatedUsers] = useState<ICandidateRecentRegistrationHit[]>([]);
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

		const [
			recent_reg_education,
			recent_reg_date_from,
			recent_reg_date_to,
			recent_reg_nationality,
			recent_reg_country,
			recent_reg_city
		] = filters;

		const formattedParams = formatDashboardDateParams(
			new URLSearchParams(Array.from(searchParams?.entries() || []))
		);
		const searchParamsString = searchParams?.toString() || '';
		const [prevDeps, setPrevDeps] = useState({filters, searchParamsString});
		const filtersChanged =
			JSON.stringify(prevDeps.filters) !== JSON.stringify(filters) ||
			prevDeps.searchParamsString !== searchParamsString;

		if (filtersChanged) {
			setPrevDeps({filters, searchParamsString});
			setPage(1);
			setAccumulatedUsers([]);
		}

		const activePage = filtersChanged ? 1 : page;
		const queryString = convertSearchParamsToQueryString({
			searchParams: {
				...Object.fromEntries(formattedParams.entries()),
				page: String(activePage),
				...(recent_reg_education && {education: recent_reg_education as string}),
				...(recent_reg_date_from && {from: dayjs(recent_reg_date_from as string | Date).format('YYYY-MM-DD')}),
				...(recent_reg_date_to && {to: dayjs(recent_reg_date_to as string | Date).format('YYYY-MM-DD')}),
				...(recent_reg_nationality && {nationality: recent_reg_nationality as string}),
				...(recent_reg_country && {country: recent_reg_country as string}),
				...(recent_reg_city && {city: recent_reg_city as string})
			}
		});

		const {data, isLoading} = useKbFetch<ICandidateRecentRegistrationsResponse>({
			url: `${API_LINKS.CANDIDATE_ANALYTICS_RECENT_REGISTRATIONS}${queryString}`,
			swrOptions: {
				revalidateOnMount: true
			}
		});
		const hits = data?.hits?.hits;

		useEffect(() => {
			if (hits) {
				if (activePage === 1) {
					setAccumulatedUsers(hits);
				} else {
					setAccumulatedUsers((prev) => {
						// Prevent duplicate hits if SWR re-fires
						const existingIds = new Set(prev.map(({_id}) => _id));
						const uniqueNewHits = hits.filter(({_id}) => !existingIds.has(_id));
						if (uniqueNewHits.length === 0) return prev;

						return [...prev, ...uniqueNewHits];
					});
				}
			}
		}, [data, activePage]);

		const totalPages = data?.hits?.total?.value ? Math.ceil(data.hits.total.value / 20) : 1;
		const hasNextPage = !isLoading && page < totalPages;

		const loadNextPage = (): void => {
			setPage((prev) => prev + 1);
		};

		return {users: accumulatedUsers, isLoading, hasNextPage, loadNextPage};
	};

export default useDashboardCandidateAnalyticsRecentRegistrations;
