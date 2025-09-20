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
