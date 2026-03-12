import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IAgency, IAgencyDetailsStatistics} from '@agency/_lib/models/agency.interface';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {useTranslations} from 'next-intl';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {IKbTab} from '@bloovo/web-core/ui';
import {getAgencyTabs} from '@agency/_lib/utils/get-agency-tabs';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {isAdmin} from '@users/_lib/utils/user-type';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';

export const useAgencyDetails = ({
	agencyId,
	router
}: {
	agencyId: string;
	router: AppRouterInstance;
}): {
	agency: IAgency | null;
	handleChangeTab: ({value}: {value: string}) => void;
	agencyTabs: IKbTab[];
	statistics?: IAgencyDetailsStatistics | null;
} => {
	const t = useTranslations('agency');
	const agencyTabs = getAgencyTabs({t, agencyId});
	const {userFullData} = useCurrentUserContext();
	const {type: userType} = (userFullData as IAdminUserData & IJobseekerUserData) || {};
	const isAdminUser = isAdmin({userType});
	const {data: agency} = useKbFetch<IAgency>({
		url: AGENCY_APIS.GET_BY_ID({agencyId}),
		shouldHitApi: isAdminUser
	});
	const agencyData = isAdminUser ? agency : userFullData;
	const {data: statistics} = useKbFetch<IAgencyDetailsStatistics>({
		url: AGENCY_APIS.GET_AGENCY_STATISTICS({agencyId})
	});
	const handleChangeTab = ({value}: {value: string}) => {
		// when build the pages we need to make a switch case for each tab to push the right path
		if (value === '/shared-jobs') {
			router.push(getRouteWithLocale({route: `${AGENCY_ROUTES.AGENCY_BASE_ROUTE(agencyId)}${value}`}));
		} else {
			router.push(`${AGENCY_ROUTES.AGENCY_BASE_ROUTE(agencyId)}${value}`);
		}
		// router.push(`${AGENCY_ROUTES.AGENCY_BASE_ROUTE(agencyId)}${value}`);
	};

	return {agency: (agencyData as IAgency) || null, handleChangeTab, agencyTabs, statistics: statistics || null};
};
