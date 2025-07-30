import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Flex, Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useRatings} from './hooks/use-rating';
import {KbRate} from '@bloovo/web-core/ui';

const RatingAverageDetails = (): React.ReactNode => {
	const t = useTranslations('rating');
	const {ratings} = useRatings();

	return (
		<Stack gap="xs" px="md">
			<Flex justify="space-between">
				<Title order={6}>{t('grade_ratio')}</Title>
				<KbRate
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
