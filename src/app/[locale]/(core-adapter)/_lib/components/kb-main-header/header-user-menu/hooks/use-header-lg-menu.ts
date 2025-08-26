import {useState} from 'react';
import {IUseHeaderLgMenuReturn} from '@core-adapter/_lib/model/header.interface';

export function useHeaderLgMenu(): IUseHeaderLgMenuReturn {
	const [expandedKey, setExpandedKey] = useState<string | null>(null);

	// Toggle expandedKey for expandable menu items
	const handleMenuItemClick = (itemKey: string) => {
		setExpandedKey((prev) => (prev === itemKey ? null : itemKey));
	};

	// Reset expandedKey to null
	const resetExpandedKey = () => {
		setExpandedKey(null);
	};

	// Get arrow direction for expandable menu items
	const getArrowDirection = (
		itemKey: string,
		hasSubItems: boolean
	): string | undefined => {
		if (!hasSubItems) return undefined;

		return expandedKey === itemKey ? 'up' : 'down';
	};

	return {
		expandedKey,
		handleMenuItemClick,
		getArrowDirection,
		resetExpandedKey
	};
}
