/**
 * Checks if a screen (top-level or sub-screen) is visible based on the
 * flat `screen_visibility` map from website settings.
 * Defaults to `true` if the key is not found in the map
 */
export const isScreenVisible = ({
	screenVisibility,
	key
}: {
	screenVisibility?: Record<string, boolean>;
	key: string;
}): boolean => {
	return screenVisibility?.[key] ?? true;
};
