'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCourseDetailsSchema} from '@graduates/_lib/utils/courses.schema';
import {Box} from '@mantine/core';
import KbCardFormWrapperWithTitle from '@core-adapter/_lib/components/kb-card-form-wrapper-with-title/kb-card-form-wrapper-with-title';

const CourseFormDetailsSection = ({
	activeTab,
	isDefaultLanguage
}: {
	activeTab: string;
	isDefaultLanguage: boolean;
}): React.ReactNode => {
	const t = useTranslations('courses');
	const courseDetailsSchemas = getCourseDetailsSchema({t, activeTab, isDefaultLanguage});

	return courseDetailsSchemas.map(({title, schema}) => (
		<KbCardFormWrapperWithTitle key={`${schema.name}-${activeTab}`} title={title}>
			<Box p="md">
				<KbInputsRenderer inputSchema={schema} />
			</Box>
		</KbCardFormWrapperWithTitle>
	));
};

export default CourseFormDetailsSection;
