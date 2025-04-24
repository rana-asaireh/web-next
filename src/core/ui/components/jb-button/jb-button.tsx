'use client';

import React, {memo} from 'react';
import {Button, Text} from '@mantine/core';
import {IJbButton} from './models/jb-button.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

/**
 * JbButton Component
 *
 * This component renders a customizable button using the @mantine/core library. It is designed to be
 * flexible and reusable by accepting various props through a schema adhering to the IJbButton interface.
 *
 * Props:
 * - schema: An object adhering to the IJbButton interface, containing properties to customize the button.
 *   - type: The type of the button (default: 'button').
 *   - size: The size of the button (default: 'md').
 *   - variant: The variant of the button (default: 'filled').
 *   - color: The color of the button.
 *   - radius: The border radius of the button.
 *   - disabled: Boolean indicating if the button is disabled (default: false).
 *   - loading: Boolean indicating if the button shows a loading state (default: false).
 *   - leftSection: Element to be displayed on the left side of the button.
 *   - rightSection: Element to be displayed on the right side of the button.
 *   - children: The content inside the button, which can be any valid React node.
 *   - label: Text label for the button.
 *   - fullWidth: Boolean indicating if the button should take the full width of its container.
 * - onClick: Function to be called when the button is clicked. This function receives the click event as an argument.
 *
 * This component leverages the Mantine UI library to provide a consistent and customizable button UI element
 * that can be easily integrated into any React application.
 *
 * Example Usage:
 * ```jsx
 * <JbButton schema={{ size: 'lg', color: 'info', label: 'Submit' }} onClick={handleClick}>
 *   Click Me
 * </JbButton>
 * ```
 *
 * @component
 * @example
 * // Example usage with label and click handler
 * <JbButton schema={{ size: 'lg', color: 'info', label: 'Submit' }} onClick={handleClick}>
 *   Click Me
 * </JbButton>
 *
 * @example
 * // Example usage with fullWidth and custom leftSection
 * <JbButton
 *   schema={{ size: 'md', color: 'green', fullWidth: true, leftSection: <Icon name="check" /> }}
 *   onClick={handleSubmit}
 * >
 *   Submit
 * </JbButton>
 */

const JbButton = <T extends IJbButton>({
	schema,
	onClick,
	onMouseEnter,
	onMouseLeave
}: {
	schema: T;
	onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
	onMouseEnter?: React.MouseEventHandler<HTMLButtonElement> | undefined;
	onMouseLeave?: React.MouseEventHandler<HTMLButtonElement> | undefined;
}) => {
	const {
		type = 'button',
		size = 'md',
		variant = 'filled',
		color,
		radius = 'sm',
		disabled = false,
		loading = false,
		leftSection,
		rightSection,
		children,
		label,
		fullWidth = true,
		height,
		requiredPermissions,
		allowedUserTypes
	} = schema;
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return !requiredPermissions ||
		hasPermission({
			requiredPermissions: requiredPermissions as string[]
		}) ||
		isAllowedUserTypeToPerformAction({
			userTypes: allowedUserTypes as string[]
		}) ? (
			<Button
				size={size}
				variant={variant}
				color={color}
				radius={radius}
				disabled={disabled}
				loading={loading}
				leftSection={leftSection}
				rightSection={rightSection}
				fullWidth={fullWidth}
				type={type}
				onMouseEnter={onMouseEnter}
				onMouseLeave={onMouseLeave}
				onClick={onClick}
				h={height}
			>
				{label && <Text fw="bold">{label}</Text>} {children}
			</Button>
		) : null;
};

export default memo(JbButton);
