import JbRate from '@/core/ui/components/jb-rate/jb-rate';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Flex, Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useRatings} from './hooks/use-rating';

const RatingAverageDetails = (): React.ReactNode => {
	const t = useTranslations('rating');
	const {ratings} = useRatings();

	return (
		<Stack gap="xs" px="md">
			<Flex justify="space-between">
				<Title order={6}>{t('grade_ratio')}</Title>
				<JbRate
					schema={{name: 'grade_ratio', readonly: true}}
					value={ratings?.avgRating as number}
				/>
			</Flex>
			<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
				{`${t('hiring_team_reviews')} (${ratings?.ratingsCount})`}
			</Text>
		</Stack>
	);
};

export default RatingAverageDetails;
