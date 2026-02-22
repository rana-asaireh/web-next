import {ReactNode} from 'react';
import {Card, Group, Stack, Text} from '@mantine/core';

/**
 * CourseContactDetailsItem component represents a single shared detail item.
 * It displays a label on top and a pill-styled box containing an icon and a value.
 *
 * @param {label: string;value: string | ReactNode;icon?: ReactNode;} props - The component props.
 * @returns {ReactNode}
 */

export const CourseDetailsItem = ({
	label,
	value,
	icon
}: {
	label: string;
	value: string | ReactNode;
	icon?: ReactNode;
}): ReactNode => {
	return (
		<Stack gap="sm">
			<Text size="sm" fw={500} c="gray.6" tt="uppercase">
				{label}
			</Text>
			<Card bg="var(--mantine-color-primary-light)" p="sm" radius="10px" miw="200px" withBorder>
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

export default CourseDetailsItem;
