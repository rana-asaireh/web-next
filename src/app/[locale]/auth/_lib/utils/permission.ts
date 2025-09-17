import {IPermission} from '@users/_lib/models/permissions.interface';

/*
This is used to implement your own permission adapter to adapt with the prebuilt guard implementation

Example master:
export const masterPermissionAdapter = ({permissionsList}:{permissionsList:{
		_id: string;
		name: string;
		icon?: string;
		permissions: {name:string}[];
		deleted: boolean;
		fixed: boolean;
		key?: string;
		translations: ITranslations;
		is_super?: boolean;
		hidden: boolean;
	}[]}):string[]=>{
	let permissions: Array<string> = [];
	if (permissions && !permissionsList.length) {
		for (const role of permissionsList) {
			permissions = permissions.concat(role.permissions.map((perm) => perm.name.toLocaleLowerCase()));
		}

		return permissions;
	}

	return permissions;

}
 */

//SETUP:: Implement your own permission adapter
export const permission = ({
	permissionsList
}: {
	permissionsList: IPermission[];
}): string[] => {
	return permissionsList?.map(({name}) => name);
};
