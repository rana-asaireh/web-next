import {useCallback, useState} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import type {IUseThemeColorBox} from '@settings/_lib/models/theme';

/**
 * Custom hook to manage the state and logic for the ThemeColorBox component.
 * @param {string} name - The name of the form field.
 * @returns {IUseThemeColorBox} The state and handlers for the color box.
 */
export const useThemeColorBox = ({name}: {name: string}): IUseThemeColorBox => {
	const {setValue} = useFormContext();
	const value = useWatch({name});
	const [popoverOpened, setPopoverOpened] = useState(false);

	const onColorChange = useCallback(
		(color: string) => {
			setValue(name, color, {shouldDirty: true});
		},
		[setValue, name]
	);

	const toggleColorPicker = useCallback(() => {
		setPopoverOpened((opened) => !opened);
	}, []);

	return {
		value,
		popoverOpened,
		setPopoverOpened,
		onColorChange,
		toggleColorPicker
	};
};
