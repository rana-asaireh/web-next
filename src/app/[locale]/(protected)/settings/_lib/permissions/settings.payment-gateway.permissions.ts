import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasSuperAdminPermission} from '@users/_lib/utils/user-permissions';

export const SETTINGS_PAYMENT_GATEWAY_PERMISSIONS = {
	canViewPaymentGatewayMoyasarPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};
		const paidJobApplicationsEnabled = !!websiteSettings?.enable_paid_job_applications;

		return {
			isVisible: paidJobApplicationsEnabled && hasSuperAdminPermission({userPermissions})
		};
	}
};
