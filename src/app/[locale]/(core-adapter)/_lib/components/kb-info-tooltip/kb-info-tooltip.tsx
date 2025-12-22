import React from 'react';
import {IconQuestionMark} from '@tabler/icons-react';
import {Center, Tooltip} from '@mantine/core';

/**
 * Renders a circular info icon with an optional tooltip.
 *
 * @param size - Diameter of the icon container in pixels (defaults to 14).
 * @param tooltipText - Optional text to show inside a tooltip when hovering the icon.
 * @param onClick - Optional click handler invoked when the icon container is clicked.
 * @returns A React node containing the info icon and optional tooltip.
 */
const KbInfoTooltip = ({
	size = 12,
	tooltipText = '',
	onClick
}: {
	size?: number;
	tooltipText?: string;
	onClick?: () => void;
}): React.ReactNode => {
	const containerSize = size;
	const iconSize = size - 2;
	const containerRadius = size / 2;

	return (
		<Center
			w={containerSize}
			h={containerSize}
			bg="black"
			bdrs={containerRadius}
			className="cursor-pointer"
			onClick={onClick}
		>
			{tooltipText ? (
				<Tooltip label={tooltipText} position="right">
					<IconQuestionMark color="white" stroke={3} size={iconSize} />
				</Tooltip>
			) : (
				<IconQuestionMark color="white" stroke={3} size={iconSize} />
			)}
		</Center>
	);
};

export default KbInfoTooltip;
