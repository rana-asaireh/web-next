import React from 'react';
import {Avatar, Group, Stack, Text} from '@mantine/core';
import {IconUserFilled} from '@tabler/icons-react';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {DashboardCandidateRecentRegistrationUserCardProps} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';

const DashboardCandidateRecentRegistrationUserCard = ({
	user,
	langKey
}: DashboardCandidateRecentRegistrationUserCardProps): React.ReactNode => {
	const {_source} = user;
	const {profile_picture, full_name, current_country_of_residence, work_experiences} = _source;
	const country = getFieldTranslation({
		field: current_country_of_residence,
		locale: langKey,
		translationKey: 'job_seeker'
	});
	const imageSrc = profile_picture
		? getStreamableFileUrl({
				id: profile_picture,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: false
			})
		: undefined;

	return (
		<Group gap="sm" wrap="nowrap" align="flex-start">
			<Avatar src={imageSrc} alt={full_name} size="50" radius="50%" bg="body">
				<IconUserFilled size={24} color="var(--mantine-color-primary-filled)" />
			</Avatar>
			<Stack gap={0} style={{overflow: 'hidden'}} flex={1}>
				<Text fz="sm" fw={500} c="dark.9" truncate>
					{full_name}
				</Text>
				{work_experiences && <Text truncate>{work_experiences}</Text>}
				{country && <Text truncate>{country}</Text>}
			</Stack>
		</Group>
	);
};

export default DashboardCandidateRecentRegistrationUserCard;
