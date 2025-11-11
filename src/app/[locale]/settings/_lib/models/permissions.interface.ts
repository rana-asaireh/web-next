import {ControllerRenderProps} from 'react-hook-form';
import {usePermissionsForm} from '../hooks/user-roles/use-permissions-form';
import {IUserRolesItemGetModel} from './user-roles.interface';

export interface IPermission {
	_id: string;
	name?: string;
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
	field: ControllerRenderProps<IPermissionsForm, 'permissions'>;
}

export interface IPermissionContentProps {
	permissions: IPermissionCategory[];
	getGroupedPermissions: Record<string, Record<string, IPermission[]>>;
	field: ControllerRenderProps<IPermissionsForm, 'permissions'>;
	handleCheckboxChange: (
		val: React.SetStateAction<{value: string[]}>
	) => void;
	t: (key: string) => string;
	disabled?: boolean;
}

export interface IPermissionsFormProps {
	form: ReturnType<typeof usePermissionsForm>['form'];
	permissions: IPermissionCategory[];
	getGroupedPermissions:
		| Record<string, Record<string, IPermission[]>>
		| undefined;
	isLoading: boolean;
	isUpdate?: boolean;
	id?: string;
	role?: IUserRolesItemGetModel;
	isSubmitDisabled: boolean;
	handleSubmit: () => void;
	disabled?: boolean;
	hideSubmitButton?: boolean;
}

export interface IPermissionsTabsProps {
	field: ControllerRenderProps<IPermissionsForm, 'permissions'>;
	permissions: IPermissionCategory[];
	getGroupedPermissions: Record<string, Record<string, IPermission[]>>;
	disabled?: boolean;
}

export interface IPermissionsForm {
	name: string;
	permissions: string[];
}

export interface IGroupViewModel {
	groupName: string;
	perms: IPermission[];
	isAllSelected: boolean;
	onToggleGroup: () => void;
}

export interface IUsePermissionContentOptions {
	getGroupedPermissions: Record<string, Record<string, IPermission[]>>;
	selectedPermissions: string[];
	onChangeSelected: (ids: string[]) => void;
}

export interface IUsePermissionContentResult {
	getGroupsForCategory: (categoryKey: string) => IGroupViewModel[];
}
