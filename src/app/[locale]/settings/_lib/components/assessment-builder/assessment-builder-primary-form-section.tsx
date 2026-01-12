import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo, ReactNode, useMemo} from 'react';
import {getBasicDetailsSchemas} from '@settings/_lib/utils/assessment-builder.schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const AssessmentBuilderNameInputSection = ({editMode = false}: {editMode?: boolean}): ReactNode => {
	const t = useTranslations('assessment_builder');
	const title = editMode ? t('update_assessment') : t('create_new_assessment');

	const basicDetailsSchemas = useMemo(() => getBasicDetailsSchemas({t}), []);

	return (
		<KbListPrimaryCard>
			<Stack>
				<Title order={6}>{title}</Title>
				{basicDetailsSchemas.map((schema, index) => (
					<KbInputsRenderer key={`basic_details_${index}`} inputSchema={schema} />
				))}
			</Stack>
		</KbListPrimaryCard>
	);
};

export default memo(AssessmentBuilderNameInputSection);
