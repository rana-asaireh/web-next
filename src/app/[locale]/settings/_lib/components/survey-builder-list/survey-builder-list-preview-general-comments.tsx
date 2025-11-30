import React from 'react';
import {Card, Group, Text, Textarea} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

/**
 * General comments section for survey preview.
 */
export const SurveyBuilderListPreviewGeneralComments: React.FC = () => {
	const t = useTranslations('survey_builder_list');

	return (
		<Card withBorder p="md">
			<Group gap="xs" mb="xs">
				<Text fw={600}>{t('general_comments')}</Text>
				<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{t('justification')}
				</Text>
			</Group>
			<Textarea placeholder={t('enter_comments')} disabled minRows={4} />
		</Card>
	);
};
