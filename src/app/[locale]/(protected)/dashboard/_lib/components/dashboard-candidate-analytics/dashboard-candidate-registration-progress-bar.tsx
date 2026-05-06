import React from 'react';
import {Progress, Stack, Text} from '@mantine/core';
import {DashboardCandidateRegistrationProgressBarProps} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {calculatePercentage} from '@dashboard/_lib/utils/dashboard-candidate-analytics';

const DashboardCandidateRegistrationProgressBar = ({
	label,
	maleValue,
	femaleValue,
	total
}: DashboardCandidateRegistrationProgressBarProps): React.ReactNode => {
	const malePercentageValue = calculatePercentage({value: maleValue, total});
	const femalePercentageValue = calculatePercentage({value: femaleValue, total});

	return (
		<Stack>
			<Text fw={500}>{label}</Text>
			<Progress.Root size={26} radius="md" bg="gray.1" styles={{section: {justifyContent: 'flex-start'}}}>
				<Progress.Section value={malePercentageValue} color="indigo.0">
					<Progress.Label c="dark.9" fw="normal">
						{maleValue.toLocaleString()}
					</Progress.Label>
				</Progress.Section>
				<Progress.Section value={femalePercentageValue} color="red.0">
					<Progress.Label c="dark.9" fw="normal">
						{femaleValue.toLocaleString()}
					</Progress.Label>
				</Progress.Section>
			</Progress.Root>
		</Stack>
	);
};

export default DashboardCandidateRegistrationProgressBar;
