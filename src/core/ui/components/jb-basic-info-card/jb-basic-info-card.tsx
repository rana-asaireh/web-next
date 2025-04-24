import {
	Box,
	MantineSize,
	Flex,
	Card,
	Text,
	Tooltip,
	Stack
} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbLink from '@/core/ui/components/jb-link/jb-link';

const JbBasicInfoCard = ({
	title,
	subtitle,
	icon,
	link
}: {
	title?: React.ReactNode;
	subtitle?: React.ReactNode;
	gap?: MantineSize;
	icon: React.ReactNode;
	link?: string;
}): React.ReactNode => {
	const subtitleRenderer = (
		<Tooltip withArrow label={subtitle} className="break-word">
			<Text c={LAYOUT_COLORS.SUB_HEADING} px="0" size="sm" lineClamp={1}>
				{subtitle || '-'}
			</Text>
		</Tooltip>
	);

	return (
		<Card shadow="sm" py="lg" px="md" radius="md" withBorder h={100}>
			<Flex align="center" gap="xs">
				<Box>{icon}</Box>
				<Box px="0">
					<Text c={LAYOUT_COLORS.HEADING} px="0" fw="bold">
						{title}
					</Text>
					{subtitle ? (
						<Stack gap={0} w="auto">
							{link ? (
								<JbLink
									href={link}
									underline="hover"
									target="_blank"
									color={LAYOUT_COLORS.SUB_HEADING}
								>
									{subtitleRenderer}
								</JbLink>
							) : (
								subtitleRenderer
							)}
						</Stack>
					) : (
						subtitleRenderer
					)}
				</Box>
			</Flex>
		</Card>
	);
};

export default JbBasicInfoCard;
