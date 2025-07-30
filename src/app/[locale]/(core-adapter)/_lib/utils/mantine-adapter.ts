'use client';

import {createTheme, mergeThemeOverrides} from '@mantine/core';
import {theme} from '@bloovo/web-core/theme';

//SETUP:: Customize your theme
const customTheme = createTheme({
	cursorType: 'pointer'
});
const appTheme = mergeThemeOverrides(theme, customTheme);
export default appTheme;
