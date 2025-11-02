import {useCallback, useState} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import type {IUseBrandingThemeColorBox} from '@settings/_lib/models/branding-theme.interface';

/**
 * Custom hook to manage the state and logic for the BrandingThemeColorBox component.
 * @param {string} name - The name of the form field.
 * @returns {IUseBrandingThemeColorBox} The state and handlers for the color box.
 */
export const useBrandingThemeColorBox = ({
	name
}: {
	name: string;
}): IUseBrandingThemeColorBox => {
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
