import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const USER_JOB_TEMPLATE_PERMISSIONS = {
	canViewJobTemplatesPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_LIST]
	}),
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
	})
};
