import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Badge, Group, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import classes from './styles/rating.module.css';
import {KbRate} from '@bloovo/web-core/ui';
import ReviewerNameTitle from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/reviewer-name-title';
import React from 'react';

const RateItemDetails = ({
	fullName,
	companyName,
	ratingValue,
	review
}: {
	companyName?: string;
	fullName?: string;
	ratingValue: number;
	review: string;
}): React.ReactNode => {
	const t = useTranslations('rating');

	return (
		<Stack gap="sm">
			<ReviewerNameTitle
				primaryName={fullName}
				secondaryInfo={companyName}
			/>
			<Group gap="sm">
				<KbRate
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
