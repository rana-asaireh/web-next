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
 * @param {string} [props.tt] - Text transform for the badge (e.g., 'none', 'uppercase').
 * @param {string} props.type - The type/color variant for the badge (e.g., 'primary', 'success').
 * @param {boolean} [props.clickable] - Whether the badge is clickable.
 * @param {() => void} [props.onClick] - Callback function called when the badge is clicked.
 * @param {string | number} [props.w] - Width of the badge.
 *
 * @returns {React.ReactElement} - Returns a styled Badge with centered content.
 */
export const KbBadge = ({
	title,
	children,
	px,
	miw,
	tt,
	type,
	clickable = false,
	onClick,
	w
}: IKbBadgeProps): React.ReactElement => {
	return (
		<Badge
			color={`${type}`}
			bg={`${type}.1`}
			px={px || 'sm'}
			py="md"
			miw={miw}
			onClick={clickable ? onClick : undefined}
			className={clickable ? 'cursor-pointer' : undefined}
			radius="sm"
			tt={tt || 'none'}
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
							fz: 'sm',
							ta: 'center',
							c: type,
							maw: 'fit-content'
						}}
					>
						{title}
					</KbTruncatedText>
				)}
			</Center>
		</Badge>
	);
};
