'use client';

import {IScreenVisibility} from '@settings/_lib/models/website-settings.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import ScreenVisibilitySubItemsSection from '@settings/_lib/components/screen-visibility/screen-visibility-sub-items-section';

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
		label: (
			<Text fw="sm" c={LAYOUT_COLORS.BLACK}>
				{label}
			</Text>
		),
		inputType: INPUT_TYPE.SWITCH,
		size: 'xs'
	};

	if (hasChildren && !isChild) {
		schema.component = ScreenVisibilitySubItemsSection;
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

export const generateScreenVisibilityDefaultValues = (screens: IScreenVisibility[]): Record<string, boolean> => {
	const screenVisibility: Record<string, boolean> = {};

	screens.forEach((screen) => {
		// main screen
		screenVisibility[screen.key] = screen.visible;

		// sub screens
		screen.sub_screens?.forEach((subScreen) => {
			screenVisibility[subScreen.key] = subScreen.visible;
		});
	});

	return screenVisibility;
};
