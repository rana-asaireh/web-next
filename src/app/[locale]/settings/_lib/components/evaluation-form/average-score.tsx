'use client';

import React from 'react';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const AverageScore = ({currentScore}: {currentScore: number}): React.ReactElement => {
	const t = useTranslations('evaluation_form_layout');
	const {settings} = useWebsiteSettings();
	const fullMark = settings?.enable_line_score_evaluation_form ? settings?.evaluation_form_score : 100;

	return (
		<Text size="sm" fw={700}>
			{t('average_score')}:
			<Text ms="xs" c={'var(--mantine-color-primary-filled)'} span fw={400}>
				{Number(currentScore || 0).toFixed(2)} / {Number(fullMark || 0).toFixed(2)}
			</Text>
		</Text>
	);
};
