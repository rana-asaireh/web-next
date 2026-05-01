import {SETTINGS_PAYMENT_GATEWAY_PERMISSIONS} from '@settings/_lib/permissions/settings.payment-gateway.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const isAllowedToAccessPaymentGatewayMoyasar = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible} =
		SETTINGS_PAYMENT_GATEWAY_PERMISSIONS.canViewPaymentGatewayMoyasarPage({user, websiteSettings}) || {};

	return !!isVisible;
};
