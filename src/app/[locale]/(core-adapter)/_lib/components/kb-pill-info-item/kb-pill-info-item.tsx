import {ReactNode} from 'react';
import {Card, Group, Stack, Text} from '@mantine/core';
import {KbTruncatedText} from '@bloovo/web-core/ui';

/**
 * KbPillInfoItem component represents a single shared detail item.
 * It displays a label on top and a pill-styled box containing an icon and a value.
 *
 * @param {label: string;value: string | ReactNode;icon?: ReactNode;} props - The component props.
 * @returns {ReactNode}
 */

export const KbPillInfoItem = ({label, value, icon}: {label: string; value: string; icon?: ReactNode}): ReactNode => {
	return (
		<Stack gap="sm">
			<Text size="sm" fw={500} c="gray.6" tt="uppercase">
				{label}
			</Text>
			<Card bg="primary.1" p="sm" radius="md" miw="200px" withBorder>
				<Group gap="sm">
					{icon}
					<KbTruncatedText tooltipText={value} textSchema={{fz: 'sm', fw: 500, c: 'gray.7', maw: '80%'}}>
						{value}
					</KbTruncatedText>
				</Group>
			</Card>
		</Stack>
	);
};

export default KbPillInfoItem;
