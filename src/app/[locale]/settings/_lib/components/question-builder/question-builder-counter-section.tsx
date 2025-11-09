import {KbCounter} from '@bloovo/web-core/ui';
import {
	Box,
	getGradient,
	Stack,
	Title,
	useDirection,
	useMantineTheme
} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {miscColors} from '@theme/_lib/utils/theme.constant';

const QuestionBuilderCounterSection: React.FC<{
	initialCount: number;
	onIncrement: ({
		value,
		incrementHandler
	}: {
		value: number;
		incrementHandler: () => void;
	}) => void;
	onDecrement: ({
		value,
		decrementHandler
	}: {
		value: number;
		decrementHandler: () => void;
	}) => void;
}> = ({initialCount, onIncrement, onDecrement}) => {
	const t = useTranslations('question_builder');
	const theme = useMantineTheme();
	const {dir} = useDirection();
	const isRTL = dir === 'rtl';

	// define gradient config
	const gradientConfig = {
		from: miscColors[0],
		to: miscColors[8],
		deg: isRTL ? 90 : 270
	};

	const gradient = getGradient(gradientConfig, theme);

	return (
		<KbListPrimaryCard>
			<Box bg={gradient} p="md" bdrs="lg">
				<Stack gap="sm" maw="60%">
					<Title order={6}>{t('number_of_questions')}</Title>
					<KbCounter
						initialValue={initialCount}
						min={0}
						onIncrement={onIncrement}
						onDecrement={onDecrement}
					/>
				</Stack>
			</Box>
		</KbListPrimaryCard>
	);
};

export default memo(QuestionBuilderCounterSection);
