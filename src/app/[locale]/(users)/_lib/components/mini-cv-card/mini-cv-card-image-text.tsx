import {Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IProfileImageOverlayData} from '@users/_lib/models/applicant-data.interface';

const MiniCvCardImageText = ({
	data
}: {
	data?: IProfileImageOverlayData;
}): React.ReactNode => {
	const t = useTranslations('jobs');

	return (
		<Stack c="white" gap="xs">
			<Title order={5} c="white" fw={600}>
				{data?.fullName}
			</Title>
			<Text fz="xl">{data?.jobTitle}</Text>
			<Text fz="xl">
				{t('reference_id')}: {data?.refId}
			</Text>
		</Stack>
	);
};

export default MiniCvCardImageText;
