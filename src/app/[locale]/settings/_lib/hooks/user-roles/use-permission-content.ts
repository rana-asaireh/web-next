import {
	IPermission,
	IGroupViewModel,
	IUsePermissionContentOptions,
	IUsePermissionContentResult
} from '@settings/_lib/models/permissions.interface';

/**
 * Derives render-ready permission group view models and bulk toggle handlers.
 *
 * Given a dictionary of grouped permissions and a list of currently selected
 * permission ids, this hook returns a function to get groups for a category.
 * Each returned group contains:
 * - groupName: string identifier for the subgroup
 * - perms: the permissions within the group
 * - isAllSelected: whether all permissions in the group are selected
 * - onToggleGroup: handler to select or deselect the entire group at once
 *
 * The selection updates are delegated to the provided `onChangeSelected`
 * callback, which receives the new array of selected permission ids.
 *
 * @param {IUsePermissionContentOptions} options
 * @param {Record<string, Record<string, IPermission[]>>} options.getGroupedPermissions
 *        Permissions grouped by category then group name.
 * @param {string[]} options.selectedPermissions
 *        Currently selected permission ids.
 * @param {(ids: string[]) => void} options.onChangeSelected
 *        Callback invoked with the updated selected ids when a group is toggled.
 *
 * @returns {IUsePermissionContentResult}
 *          API exposing `getGroupsForCategory(categoryKey)` to retrieve the
 *          groups for a given category as view models with toggle handlers.
 *
 * @example
 * ```ts
 * const { getGroupsForCategory } = usePermissionContent({
 *	getGroupedPermissions,
 * 	selectedPermissions,
 * 	onChangeSelected: setSelectedPermissions
 * });
 *
 * const groups = getGroupsForCategory(activeCategoryKey);
 * // Render groups and wire up group.onToggleGroup()
 * ```
 */
export const usePermissionContent = ({
	getGroupedPermissions,
	selectedPermissions,
	onChangeSelected
}: IUsePermissionContentOptions): IUsePermissionContentResult => {
	/**
	 * Returns true if every id in `groupPermissionIds` exists in `selectedPermissions`.
	 */
	const checkIsAllSelected = (groupPermissionIds: string[]) => {
		return groupPermissionIds.every(
			(id: string) => selectedPermissions?.includes(id) ?? false
		);
	};

	/**
	 * Toggles selection for a whole group based on current `isAllSelected`.
	 * When all are selected, it removes them; otherwise it adds them all.
	 * Emits the updated ids via `onChangeSelected`.
	 */
	const onToggleGroup = ({
		groupPermissionIds,
		isAllSelected
	}: {
		groupPermissionIds: string[];
		isAllSelected: boolean;
	}) => {
		const currentSelected = new Set(selectedPermissions ?? []);

		if (isAllSelected) {
			groupPermissionIds.forEach((id: string) =>
				currentSelected.delete(id)
			);
		} else {
			groupPermissionIds.forEach((id: string) => currentSelected.add(id));
		}

		onChangeSelected(Array.from(currentSelected));
	};

	/**
	 * Maps raw permission entries into `IGroupViewModel` with toggle handlers.
	 */
	const mapEntriesToGroups = (
		entries: Array<[string, IPermission[]]>
	): IGroupViewModel[] => {
		return entries.map(([groupName, perms]) => {
			const groupPermissionIds =
				perms.map((permission) => permission._id) || [];
			const isAllSelected = checkIsAllSelected(groupPermissionIds);

			return {
				groupName,
				perms,
				isAllSelected,
				onToggleGroup: () =>
					onToggleGroup({groupPermissionIds, isAllSelected})
			};
		});
	};

	/**
	 * Produces the permission groups (with toggle handlers) for a given category.
	 */
	const getGroupsForCategory = (categoryKey: string): IGroupViewModel[] => {
		const entries = Object.entries(
			getGroupedPermissions[categoryKey] || {}
		) as Array<[string, IPermission[]]>;

		return mapEntriesToGroups(entries);
	};

	return {getGroupsForCategory};
};
