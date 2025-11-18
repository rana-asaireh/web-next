'use client';

import {Badge, Center} from '@mantine/core';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import React from 'react';
import {IKbBadgeProps} from '@core-adapter/_lib/model/kb-badge.interface';

/**
 * KbBadge is a reusable badge component that displays text in a styled Badge.
 * It uses the provided type for color and background styling.
 *
 * @param {IKbBadgeProps} props - The component props.
 * @param {string} [props.title] - The text to display in the badge.
 * @param {React.ReactNode} [props.children] - Custom content to display in the badge (e.g., icons).
 * @param {string | number} [props.px] - Horizontal padding for the badge.
 * @param {string | number} [props.miw] - Minimum width for the badge.
 * @param {string} props.type - The type/color variant for the badge (e.g., 'primary', 'success').
 * @param {() => void} [props.onClick] - Callback function called when the badge is clicked.
 * @param {string | number} [props.w] - Width of the badge.
 *
 * @returns {React.ReactElement} - Returns a styled Badge with centered content.
 */
export const KbBadge = ({
	title,
	children,
	miw,
	type,
	onClick,
	w
}: IKbBadgeProps): React.ReactElement => {
	return (
		<Badge
			color={`${type}`}
			bg={`${type}.1`}
			px="sm"
			py="md"
			miw={miw}
			onClick={onClick || undefined}
			className={onClick ? 'cursor-pointer' : undefined}
			radius="sm"
			tt="capitalize"
			w={w || 'fit-content'}
		>
			<Center w="100%">
				{children ? (
					children
				) : (
					<KbTruncatedText
						tooltipText={title}
						textSchema={{
							fw: 500,
							// fz: 'md',
							ta: 'center',
							c: type,
							maw: 'fit-content',
							tt: 'capitalize'
						}}
					>
						{title}
					</KbTruncatedText>
				)}
			</Center>
		</Badge>
	);
};
