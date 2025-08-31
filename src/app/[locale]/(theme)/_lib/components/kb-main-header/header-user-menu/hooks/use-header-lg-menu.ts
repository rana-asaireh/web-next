import {useState} from 'react';
import {
	IUseHeaderLgMenuReturn,
	IUserMenuItem
} from '@theme/_lib/model/header.interface';

/**
 * Custom hook to manage the state and logic for the large screen header user menu.
 * It handles the expansion and collapse of menu items with sub-menus.
 *
 * @returns {IUseHeaderLgMenuReturn} An object containing state and functions for menu management.
 */
export function useHeaderLgMenu(): IUseHeaderLgMenuReturn {
	const [expandedKey, setExpandedKey] = useState<string | null>(null);

	/**
	 * Toggles the expanded state of a menu item.
	 * If the clicked item is already expanded, it collapses it. Otherwise, it expands the clicked item.
	 * @param {string} itemKey - The key of the menu item to toggle.
	 */
	const handleMenuItemClick = (itemKey: string) => {
		setExpandedKey((prev) => (prev === itemKey ? null : itemKey));
	};

	/**
	 * Resets the expanded key to null, collapsing any open menu item.
	 */
	const resetExpandedKey = () => {
		setExpandedKey(null);
	};

	/**
	 * Determines the direction of the arrow icon for an expandable menu item.
	 * @param {string} itemKey - The key of the menu item.
	 * @param {boolean} hasSubItems - Whether the menu item has sub-items.
	 * @returns {'up' | 'down' | undefined} The arrow direction or undefined if the item has no sub-items.
	 */
	const getArrowDirection = (
		itemKey: string,
		hasSubItems: boolean
	): 'up' | 'down' | undefined => {
		if (!hasSubItems) return undefined;

		return expandedKey === itemKey ? 'up' : 'down';
	};

	/**
	 * Processes an array of user menu items, filtering out hidden items and enriching them with UI-specific properties.
	 * @param {IUserMenuItem[]} userMenuItems - The raw array of menu items.
	 * @returns {Array<IUserMenuItem & { hasSubItems: boolean; isLast: boolean; arrowDirection: 'up' | 'down' | undefined; }>} The processed and enriched menu items.
	 */
	const getMenuItems = (userMenuItems: IUserMenuItem[]) => {
		return userMenuItems
			.filter(({show}) => show)
			.map((item, index, filteredArray) => {
				const hasSubItems =
					Array.isArray(item.subItems) && item.subItems.length > 0;
				const isLast = index >= filteredArray.length - 1;
				const arrowDirection = getArrowDirection(item.key, hasSubItems);

				return {
					...item,
					hasSubItems,
					isLast,
					arrowDirection
				};
			});
	};

	return {
		expandedKey,
		handleMenuItemClick,
		getArrowDirection,
		resetExpandedKey,
		getMenuItems
	};
}
