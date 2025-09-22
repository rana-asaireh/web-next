export interface IPermission {
	_id: string;
	actions: string[];
	name: string;
	permission_group: string;
	icon: string;
	hidden: boolean;
}
