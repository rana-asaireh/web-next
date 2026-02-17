'use client';

import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCourseApplicationStagesSchema} from '@graduates/_lib/utils/courses.schema';
import {Stack} from '@mantine/core';
import KbCardFormWrapperWithTitle from '@core-adapter/_lib/components/kb-card-form-wrapper-with-title/kb-card-form-wrapper-with-title';

const CourseFormApplicationStagesSection = (): React.ReactElement => {
	const t = useTranslations('courses');
	const locale = useLocale();
	const applicationStagesSchemas = getCourseApplicationStagesSchema({t, locale});

	return (
		<KbCardFormWrapperWithTitle title={t('application_stages')}>
			<Stack p="md">
				{applicationStagesSchemas.map((schema) => (
					<KbInputsRenderer key={schema.name} inputSchema={schema} />
				))}
			</Stack>
		</KbCardFormWrapperWithTitle>
	);
};

export default CourseFormApplicationStagesSection;
