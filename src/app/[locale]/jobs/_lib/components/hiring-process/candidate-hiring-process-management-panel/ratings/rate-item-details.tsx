import JbRate from '@/core/ui/components/jb-rate/jb-rate';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Badge, Group, Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import classes from './styles/rating.module.css';

const RateItemDetails = ({
	reviewerName,
	ratingValue,
	review
}: {
	reviewerName: string;
	ratingValue: number;
	review: string;
}): React.ReactNode => {
	const t = useTranslations('rating');

	return (
		<Stack gap="sm">
			<Title fz="sm" tt="capitalize">
				{reviewerName}
			</Title>
			<Group gap="sm">
				<JbRate
					schema={{name: 'rate', readonly: true}}
					value={ratingValue}
				/>
				<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
					{ratingValue} {t('rating')}
				</Text>
			</Group>
			<Badge
				classNames={{label: classes.ratingFeedbackLabel}}
				w="fit-content"
				h="fit-content"
				radius="sm"
				fs="italic"
				tt="none"
				bg="gray.1"
				py="sm"
			>
				<Text c={LAYOUT_COLORS.HEADING} fz="sm" px="sm">
					{review}
				</Text>
			</Badge>
		</Stack>
	);
};

export default RateItemDetails;
