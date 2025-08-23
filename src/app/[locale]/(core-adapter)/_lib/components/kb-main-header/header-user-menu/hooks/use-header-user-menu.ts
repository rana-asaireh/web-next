import {useLocale, useTranslations} from 'next-intl';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useWebsiteSettings} from '@core-adapter/_lib/hooks/use-website-settings';
import {
	IAdminUserData,
	IJobseekerUserData,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {
	getUserMenuItems,
	getUserRoleType
} from '@core-adapter/_lib/utils/header';
import {IUserMenuItem} from '@core-adapter/_lib/model/header.interface';

export const useHeaderUserMenu = ({
	user
}: {
	user?: IUserLoginData;
}): {
	userType: string;
	userMenuItems: IUserMenuItem[];
} => {
	const t = useTranslations('auth');
	const locale = useLocale();
	const {settings} = useWebsiteSettings();
	const {
		delegation_feature: delegationFeature = true,
		jobseeker_view_enabled: jobseekerViewEnabled = true
	} = settings || {};

	const {
		roles,
		type,
		delegated_users: userDelegations,
		is_user_switched,
		completed,
		confirmation_date
	} = (user as IAdminUserData & IJobseekerUserData) || {};

	const isJobseekerViewShown = !!(
		jobseekerViewEnabled &&
		!(
			type === USER_TYPE?.SYSTEM ||
			type === USER_TYPE?.AGENCY ||
			(type == USER_TYPE?.JOBSEEKER && !is_user_switched)
		)
	);
	const isProfileCompleted = !!(completed && confirmation_date);

	const userMenuItems = getUserMenuItems({
		isJobseekerViewShown,
		userDelegations,
		delegationFeature,
		isProfileCompleted,
		userType: type,
		t
	});

	const userType = getUserRoleType({
		roles,
		userType: type,
		t,
		locale
	});

	return {
		userMenuItems,
		userType
	};
};
