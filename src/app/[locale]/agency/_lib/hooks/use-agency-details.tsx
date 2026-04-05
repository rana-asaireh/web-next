import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAgency,
	IAgencyDetailsProps,
	IAgencyDetailsReturn,
	IAgencyDetailsStatistics
} from '@agency/_lib/models/agency.interface';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useTranslations} from 'next-intl';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {getAgencyTabs} from '@agency/_lib/utils/get-agency-tabs';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {isAdmin} from '@users/_lib/utils/user-type';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';

export const useAgencyDetails = ({agencyId, router}: IAgencyDetailsProps): IAgencyDetailsReturn => {
	const t = useTranslations('agency');
	const agencyTabs = getAgencyTabs({t});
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
		router.push(`${AGENCY_ROUTES.AGENCY_BASE_ROUTE({agencyId, selectedTab: value})}`);
	};

	return {agency: (agencyData as IAgency) || null, handleChangeTab, agencyTabs, statistics: statistics || null};
};
