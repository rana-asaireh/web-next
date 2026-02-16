'use client';

import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCourseApplicationStagesSchema} from '@courses/_lib/utils/courses.schema';
import CardWrapperWithTitle from '@courses/_lib/components/card-wrapper-with-title/card-wrapper-with-title';
import {Stack} from '@mantine/core';

const CourseFormApplicationStagesSection = (): React.ReactElement => {
	const t = useTranslations('courses');
	const locale = useLocale();
	const applicationStagesSchemas = getCourseApplicationStagesSchema({t, locale});

	return (
		<CardWrapperWithTitle title={t('application_stages')}>
			<Stack p="md">
				{applicationStagesSchemas.map((schema) => (
					<KbInputsRenderer key={schema.name} inputSchema={schema} />
				))}
			</Stack>
		</CardWrapperWithTitle>
	);
};

export default CourseFormApplicationStagesSection;
