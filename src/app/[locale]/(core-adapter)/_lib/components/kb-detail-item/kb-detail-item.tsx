import React, {ReactNode} from 'react';
import {Card, Group, Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

/**
 * KbDetailItem component represents a single shared detail item.
 * It displays a label on top and a pill-styled box containing an icon and a value.
 *
 * @param {IKbDetailItemProps} props - The component props.
 * @returns {React.ReactElement}
 */
export const KbDetailItem = ({
	label,
	value,
	icon
}: {
	label: string;
	value: string | ReactNode;
	icon: ReactNode;
}): React.ReactElement => {
	return (
		<Stack gap="sm">
			<Text size="sm" fw={500} c="gray.6" tt="uppercase">
				{label}
			</Text>
			<Card bg={LAYOUT_COLORS.BODY_BG} p="sm" radius="0.75rem" miw="200px" withBorder>
				<Group gap="sm">
					{icon}
					<Text size="sm" fw={500} c="gray.7">
						{value}
					</Text>
				</Group>
			</Card>
		</Stack>
	);
};

export default KbDetailItem;
