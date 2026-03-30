import {GuardFn} from '../models/guard.type';
import {IGuards} from '../models/guard.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';

/**
 * Appends a screen visibility check to each guard in the provided guards map.
 *
 * Returns a new guards map where every guard first checks whether `screenKey`
 * is visible, then executes the original guard only if visible.
 *
 * If the screen is hidden, the appended visibility check short-circuits and returns `false`.
 * This function does not mutate the original `guards` object.
 *
 * @param params - Function parameters.
 * @param params.guards - Map of guards to wrap with the appended screen visibility check.
 * @param params.screenKey - Screen key used to evaluate visibility from `websiteSettings.screen_visibility`.
 *
 * @returns A new guards map with the appended screen visibility check applied to each guard.
 */
export const appendScreenVisibilityCheckToGuards = ({
	guards,
	screenKey
}: {
	guards: Record<string, GuardFn>;
	screenKey: string;
}): IGuards =>
	Object.fromEntries(
		Object.entries(guards).map(([key, guard]): [string, GuardFn] => [
			key,
			(user, websiteSettings) =>
				isScreenVisible({screenVisibility: websiteSettings?.screen_visibility, key: screenKey}) &&
				guard(user, websiteSettings)
		])
	);
