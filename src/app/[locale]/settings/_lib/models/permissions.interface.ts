import {ControllerRenderProps} from 'react-hook-form';
import {usePermissionsForm} from '../hooks/user-roles/use-permissions-form';

export interface IPermission {
	_id: string;
	name: string;
}

export interface IPermissionCategory {
	key: string;
	label: string;
	permissions: IPermission[];
	icon: string;
}

export interface IPermissionCategoryGridProps {
	permissions: IPermissionCategory[];
	activeTab: string;
	setActiveTab: (key: string) => void;
	t: (key: string) => string;
}

export interface IPermissionContentProps {
	permissions: IPermissionCategory[];
	activeTab: string;
	groupedPermissions: Record<string, Record<string, IPermission[]>>;
	field: ControllerRenderProps<IPermissionsForm, 'permissions'>;
	handleCheckboxChange: (
		val: React.SetStateAction<{value: string[]}>
	) => void;
	t: (key: string) => string;
}

export interface IPermissionsFormProps {
	form: ReturnType<typeof usePermissionsForm>['form'];
	permissions: IPermissionCategory[] | undefined;
	groupedPermissions:
		| Record<string, Record<string, IPermission[]>>
		| undefined;
	isLoading: boolean;
}

export interface IPermissionsTabsProps {
	field: ControllerRenderProps<IPermissionsForm, 'permissions'>;
	permissions: IPermissionCategory[];
	groupedPermissions: Record<string, Record<string, IPermission[]>>;
}

export interface ICreateRolePayload {
	name: string;
	permissions: {_id: string}[];
}

export interface IUseCreateRole {
	createRole: (payload: ICreateRolePayload) => Promise<void>;
	isLoading: boolean;
	error: Error | null;
}

export interface IPermissionsForm {
	name: string;
	name_ar: string;
	permissions: string[];
}
