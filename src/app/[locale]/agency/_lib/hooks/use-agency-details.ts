import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IAgency} from '@agency/_lib/models/agency.interface';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {TABS_DETAILS} from '@agency/_lib/constants/constant';
import {useTranslations} from 'next-intl';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';

export const useAgencyDetails = ({
	agencyId,
	router
}: {
	agencyId: string;
	router: AppRouterInstance;
}): {
	agency: IAgency | null;
	handleChangeTab: ({value}: {value: string}) => void;
	agencyTabs: {label: string; value: string}[];
} => {
	const t = useTranslations('agency');
	const {data: agency} = useKbFetch<IAgency>({
		url: AGENCY_APIS.GET_BY_ID({agencyId})
	});
	const handleChangeTab = ({value}: {value: string}) => {
		// when build the pages we need to make a switch case for each tab to push the right path
		router.push(`${AGENCY_ROUTES.AGENCY_PASS_ROUTE(agencyId)}${value}`);
	};
	const agencyTabs = TABS_DETAILS.map((tab) => ({label: t(tab.label), value: tab.value}));

	return {agency: agency || null, handleChangeTab, agencyTabs};
};
