import {RingProgress, Stack, Text} from '@mantine/core';

const PublicJobScore = ({
	score = 0,
	showScore,
	label
}: {
	score?: number;
	showScore: boolean;
	label: string;
}): React.ReactNode => {
	if (!showScore || score == null) return null;

	return (
		<Stack gap={0} align="center">
			<RingProgress
				size={120}
				thickness={4}
				sections={[{value: score, color: 'primary'}]}
				label={
					<Text fz="lg" ta="center">
						{score}%
					</Text>
				}
			/>
			<Text opacity={0.5} fz={14} ta="center">
				{label}
			</Text>
		</Stack>
	);
};

export default PublicJobScore;
