import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Card, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo, ReactNode, useMemo} from 'react';
import {getBasicDetailsSchemas} from '@settings/_lib/utils/assessment-builder.schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {HEADER_HEIGHT, MAIN_CONTENT_PADDING, MAIN_SIDE_NAV_DEFAULT_HEIGHT} from '@theme/_lib/constants/theme.constant';

const AssessmentBuilderNameInputSection = ({editMode = false}: {editMode?: boolean}): ReactNode => {
	const t = useTranslations('assessment_builder');
	const title = editMode ? t('update_assessment') : t('create_new_assessment');

	const basicDetailsSchemas = useMemo(() => getBasicDetailsSchemas({t}), []);

	return (
		<Card p="0" pos="sticky" top={HEADER_HEIGHT + MAIN_CONTENT_PADDING} w="100%">
			<KbListPrimaryCard>
				<Stack mih={{base: 'auto', md: MAIN_SIDE_NAV_DEFAULT_HEIGHT}}>
					<Title size="18">{title}</Title>
					{basicDetailsSchemas.map((schema, index) => (
						<KbInputsRenderer key={`basic_details_${index}`} inputSchema={schema} />
					))}
				</Stack>
			</KbListPrimaryCard>
		</Card>
	);
};

export default memo(AssessmentBuilderNameInputSection);
