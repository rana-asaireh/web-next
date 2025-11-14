import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Card, Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const DraggableLookupHint = ({
	icon,
	message,
	translationNamespace
}: {
	icon: ReactNode;
	message: string;
	translationNamespace: string;
}): ReactNode => {
	const t = useTranslations(translationNamespace);

	return (
		<Card radius="md" withBorder={false} bg="blue.1" p="md">
			<Flex align="center" gap="sm">
				{icon}
				<Text c={LAYOUT_COLORS.INFO_HEADING} size="md">
					{t(message)}
				</Text>
			</Flex>
		</Card>
	);
};

export default DraggableLookupHint;
