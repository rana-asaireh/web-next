'use client';

import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ScreenVisibility} from '@settings/_lib/models/website-settings.interface';
import ScreenVisibilitySubItemsSection from '@system-admin/_lib/components/screen-visibility/screen-visibility-sub-items-section';

const mapScreenToInputSchema = ({
	screen,
	locale,
	isChild = false
}: {
	screen: ScreenVisibility;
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
	screens: ScreenVisibility[];
	locale: string;
}): InputSchema[] => {
	return screens.map((screen) => mapScreenToInputSchema({screen, locale}));
};

export const generateScreenVisibilityDefaultValues = (screens: ScreenVisibility[]): Record<string, boolean> => {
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

/**
 * Checks if a top-level screen is visible based on screen_visibility settings.
 * Defaults to `true` if the key is not found in the array (safe fallback).
 */
export const isScreenVisible = ({
	screenVisibility,
	key
}: {
	screenVisibility?: ScreenVisibility[];
	key: string;
}): boolean => {
	if (!screenVisibility?.length) return true;
	const screen = screenVisibility.find((s) => s.key === key);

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
	screenVisibility?: ScreenVisibility[];
	parentKey: string;
	subKey: string;
}): boolean => {
	if (!screenVisibility?.length) return true;
	const parent = screenVisibility.find((s) => s.key === parentKey);
	if (!parent) return true;
	if (!parent.sub_screens?.length) return true;
	const subScreen = parent.sub_screens.find((s) => s.key === subKey);

	return subScreen?.visible ?? true;
};
