import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAgency,
	IAgencyDetailsProps,
	IAgencyDetailsReturn,
	IAgencyDetailsStatistics
} from '@agency/_lib/models/agency.interface';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useLocale} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {isAdmin} from '@users/_lib/utils/user-type';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';
import useAgencyListActions from '@agency/_lib/hooks/use-agency-list-actions';
import {useDisclosure} from '@mantine/hooks';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const useAgencyDetails = ({agencyId}: IAgencyDetailsProps): IAgencyDetailsReturn => {
	const {userFullData} = useCurrentUserContext();
	const [opened, {open, close}] = useDisclosure(false);
	const locale = useLocale();
	const {type: userType} = (userFullData as IAdminUserData & IJobseekerUserData) || {};
	const isAdminUser = isAdmin({userType});
	const {onSubmit} = useAgencyListActions({});
	const {data: statistics} = useKbFetch<IAgencyDetailsStatistics>({
		url: AGENCY_APIS.GET_AGENCY_STATISTICS({agencyId})
	});
	const {data: agency} = useKbFetch<IAgency>({
		url: AGENCY_APIS.GET_BY_ID({agencyId}),
		shouldHitApi: isAdminUser
	});
	const {country, city, name, deleted, email, phone_number} = agency || {};
	const {jobs_assigned, jobs_active, profiles_uploaded} = statistics || {
		jobs_assigned: 0,
		jobs_active: 0,
		profiles_uploaded: 0
	};
	const cityName = getFieldTranslation({field: city, locale, translationKey: 'job_post'});
	const countryName = getFieldTranslation({field: country, locale, translationKey: 'job_post'});

	return {
		opened,
		open,
		close,
		onSubmit,
		name,
		deleted,
		email,
		phone_number,
		jobs_assigned,
		jobs_active,
		profiles_uploaded,
		cityName,
		countryName,
		agency
	};
};
