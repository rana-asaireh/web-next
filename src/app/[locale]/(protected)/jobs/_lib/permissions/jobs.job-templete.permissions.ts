import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {isSiteMangerSystem} from '@users/_lib/utils/user-type';

export const USER_JOB_TEMPLATE_PERMISSIONS = {
	canCreateJobTemplates: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_CREATE]
	}),
	canUpdateJobTemplates: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_UPDATE]
	}),
	canDeleteJobTemplates: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_DELETE]
	}),
	canUploadJobTemplates: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_UPLOAD]
	}),
	canDownloadJobTemplates: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_DOWNLOAD]
	}),
	canViewJobTemplatesPage: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				!isSiteMangerSystem({user}) &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_LIST],
					userPermissions
				})
		};
	}
};
