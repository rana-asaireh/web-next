import {useCallback} from 'react';
import {
	IPermission,
	IGroupViewModel,
	IUsePermissionContentOptions,
	IUsePermissionContentResult
} from '@settings/_lib/models/permissions.interface';

export const usePermissionContent = ({
	groupedPermissions,
	selectedPermissions,
	onChangeSelected
}: IUsePermissionContentOptions): IUsePermissionContentResult => {
	const getGroupsForCategory = useCallback(
		(categoryKey: string): IGroupViewModel[] => {
			const entries = Object.entries(
				groupedPermissions[categoryKey] || {}
			) as Array<[string, IPermission[]]>;

			return entries.map(
				([groupName, perms]: [string, IPermission[]]) => {
					const groupPermissionIds = perms.map(
						(p: IPermission) => p._id
					);
					const safeSelected = selectedPermissions || [];
					const isAllSelected = groupPermissionIds.every(
						(id: string) => safeSelected.includes(id)
					);

					const onToggleGroup = () => {
						const currentSelected = new Set(safeSelected);
						if (isAllSelected) {
							groupPermissionIds.forEach((id: string) =>
								currentSelected.delete(id)
							);
						} else {
							groupPermissionIds.forEach((id: string) =>
								currentSelected.add(id)
							);
						}
						onChangeSelected(Array.from(currentSelected));
					};

					return {groupName, perms, isAllSelected, onToggleGroup};
				}
			);
		},
		[groupedPermissions, selectedPermissions, onChangeSelected]
	);

	return {getGroupsForCategory};
};
