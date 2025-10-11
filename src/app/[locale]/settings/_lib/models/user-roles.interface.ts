import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, TranslationFunction} from '@bloovo/web-core/ui';
import {
	IPermission,
	IPermissionCategory,
	IPermissionsForm
} from './permissions.interface';
import {ITranslation} from '@bloovo/web-core/models';
import {TranslationValues} from 'next-intl';
import {useZodForm} from '@/app/[locale]/(core-adapter)/_lib/hooks/use-zod-form';
import {ControllerRenderProps, FieldPath, FieldValues} from 'react-hook-form';
import {SetStateAction} from 'react';

export interface IUserRolesItemGetModel {
	_id: string;
	is_super: boolean;
	fixed: boolean;
	name: string;
	icon: string;
	deleted: boolean;
	permissions: string[] | IPermission[];
	translations: ITranslation;
}

export interface IUserRolesList extends IElasticResponse {
	docs: IUserRolesItemGetModel[];
}

export interface IUserRolesHeaderProps {
	onClickAddButton: () => void;
	isPending: boolean;
}

export interface IUserRolesCardProps {
	role: IUserRolesItemGetModel;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	isPending: boolean;
}

export interface IUserRolesCardTitleProps {
	name: string;
}

export interface IUserRolesCardActionsProps {
	role: IUserRolesItemGetModel;
	fixed: boolean;
	deleted: boolean;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	isPending: boolean;
}

export interface IUserRolesListProps {
	userRolesListData: IUserRolesList | undefined;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	isPending: boolean;
}

export interface IUseUserRolesList {
	userRolesListData: IUserRolesList | undefined;
	isLoadingUserRolesList: boolean;
	userRolesListError: Errors | null;
}

export interface IUseUserRolesActions {
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	onClickAddButton: () => void;
	isPending: boolean;
}

export interface IUserRoleActionsHookResult {
	t: TranslationFunction;
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	hasPermission: ({
		requiredPermissions
	}: {
		requiredPermissions: string[];
	}) => boolean;
	isAllowedUserTypeToPerformAction: ({
		userTypes
	}: {
		userTypes: string[];
	}) => boolean;
	handleRoleAction: ({actionType}: {actionType: string}) => Promise<void>;
	getModalTranslations: (key: string, values?: TranslationValues) => string;
}

export interface IUsePermissionsForm {
	form: ReturnType<typeof useZodForm<IPermissionsForm>>;
	getPermissionCategories: IPermissionCategory[];
	getGroupedPermissions:
		| Record<string, Record<string, IPermission[]>>
		| undefined;
	isLoading: boolean;
	role: IUserRolesItemGetModel | undefined;
	isSubmitDisabled: boolean;
	handleSubmit: () => void;
}

export interface IUsePermissionsTabsOptions<
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>
> {
	permissions: IPermissionCategory[];
	field: ControllerRenderProps<TFieldValues, TName>;
}

export interface IUsePermissionsTabsResult {
	activeTab: string;
	setActiveTab: (tab: string) => void;
	getActivePermissions: IPermissionCategory[];
	onSinglePermissionCheckboxChange: (
		val: SetStateAction<{value: string[]}>
	) => void;
}

export interface IUseRolePermissionsFormOptions {
	form: ReturnType<typeof useZodForm<IPermissionsForm>>;
	isUpdate?: boolean;
	id?: string;
	permissions?: IPermissionCategory[];
	getGroupedPermissions?: Record<string, Record<string, IPermission[]>>;
	isLoading?: boolean;
	role?: {name?: string; permissions?: Array<string | {_id: string}>};
}

export interface IUseUserRolesCardResult {
	localizedName: string;
	headerBg: string;
}
