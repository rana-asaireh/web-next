'use client';

import {IScreenVisibility} from '@settings/_lib/models/website-settings.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import ScreenVisibilitySubItemsSection from '@system-admin/_lib/components/screen-visibility/screen-visibility-sub-items-section';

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
