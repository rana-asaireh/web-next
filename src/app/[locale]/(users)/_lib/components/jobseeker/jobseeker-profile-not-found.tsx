import {Card, Flex, Text} from '@mantine/core';
import {IconUserX} from '@tabler/icons-react';
import {IconSizeValues, LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';

const JobseekerProfileNotFound = (): React.ReactNode => {
	const t = useTranslations('hiring_process');

	return (
		<Card h="100%" p="lg" shadow="sm">
			<Flex
				pt={{xs: '20vh'}}
				direction="column"
				justify="center"
				align="center"
				gap="md"
			>
				<IconUserX
					color="var(--mantine-color-info-5)"
					stroke={1}
					size={IconSizeValues.xl}
				/>
				<Text c={LAYOUT_COLORS.SUB_HEADING}>
					{t('jobseeker_deleted')}
				</Text>
			</Flex>
		</Card>
	);
};

export default JobseekerProfileNotFound;
