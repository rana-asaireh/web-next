'use client';

import {IScreenVisibility} from '@settings/_lib/models/website-settings.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';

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

/**
 * Checks if all sub-screens (children) are disabled.
 */
export const checkIfAllSubScreensAreDisabled = ({
	childNames,
	parentInputName,
	getValues
}: {
	childNames: string[];
	getValues: (name: string) => unknown;
	parentInputName: string;
}): boolean => {
	return childNames.every((name) => (name === parentInputName ? true : !getValues(name)));
};

const mapScreenToInputSchema = ({
	screen,
	locale,
	isChild = false
}: {
	screen: IScreenVisibility;
	locale: string;
	isChild?: boolean;
}): InputSchema => {
	const label = getFieldTranslation({field: screen, locale});
	const hasChildren = screen.sub_screens?.length > 0;

	const schema: InputSchema = {
		name: screen.key,
		label,
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	};

	if (hasChildren && !isChild) {
		schema.children = screen.sub_screens.map((subScreen) =>
			mapScreenToInputSchema({screen: subScreen, locale, isChild: true})
		);
	}

	return schema;
};

export const generateScreenVisibilityInputSchema = ({
	screens,
	locale
}: {
	screens: IScreenVisibility[];
	locale: string;
}): InputSchema[] => {
	return screens.map((screen) => mapScreenToInputSchema({screen, locale}));
};
