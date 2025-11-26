'use client';

import {Stack, Text, Title, Card} from '@mantine/core';
import InviewsCultureFitCustomSlider from './inviews-culture-fit-custom-slider';
import {useTranslations} from 'next-intl';
import {memo, ReactNode} from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {INVIEWS_LEVEL} from '@settings/_lib/constants/inviews.constant';

const InviewsTargetProfileCultureFitItem = ({
	name,
	value,
	level
}: {
	name: string;
	value: number;
	level: INVIEWS_LEVEL;
}): ReactNode => {
	const t = useTranslations('inviews');

	// Dynamic translation keys
	const titleKey = `${name}.${name}`;
	const keywordKey = `${name}.${level}_keyword`;
	const descriptionKey = `${name}.${level}`;
	const isCultureFitLevelHigh = level === INVIEWS_LEVEL.HIGH;

	return (
		<Card withBorder shadow="sm">
			<Stack justify="center">
				<Title order={6} ta="center">
					{t(titleKey) || name.replace('_', ' ')}
				</Title>
				<InviewsCultureFitCustomSlider value={value} />
				{keywordKey && (
					<Title
						order={6}
						fz="sm"
						c={
							isCultureFitLevelHigh
								? LAYOUT_COLORS.SUCCESS_COLOR
								: LAYOUT_COLORS.DANGER_COLOR
						}
						ta="center"
					>
						{t(keywordKey)}
					</Title>
				)}
				{descriptionKey && (
					<Text size="sm" ta="center">
						{t(descriptionKey)}
					</Text>
				)}
			</Stack>
		</Card>
	);
};

export default memo(InviewsTargetProfileCultureFitItem);
