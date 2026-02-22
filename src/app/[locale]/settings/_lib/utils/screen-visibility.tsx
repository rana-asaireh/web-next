import {IScreenVisibility} from '@settings/_lib/models/website-settings.interface';

/**
 * Checks if a top-level screen is visible based on screen_visibility settings.
 * Defaults to `true` if the key is not found in the array (safe fallback).
 */
export const isScreenVisible = ({
	screenVisibility,
	key
}: {
	screenVisibility?: IScreenVisibility[];
	key: string;
}): boolean => {
	if (!screenVisibility?.length) return true;
	const screen = screenVisibility.find(({key: screenKey}) => screenKey === key);

	return screen?.visible ?? true;
};

/**
 * Checks if a sub-screen within a parent screen is visible.
 * Defaults to `true` if the parent or sub-screen is not found (safe fallback).
 */
export const isSubScreenVisible = ({
	screenVisibility,
	parentKey,
	subKey
}: {
	screenVisibility?: IScreenVisibility[];
	parentKey: string;
	subKey: string;
}): boolean => {
	if (!screenVisibility?.length) return true;
	const parent = screenVisibility.find(({key: screenKey}) => screenKey === parentKey);
	if (!parent || !parent.sub_screens?.length) return true;
	const subScreen = parent.sub_screens.find(({key: screenKey}) => screenKey === subKey);

	return subScreen?.visible ?? true;
};
