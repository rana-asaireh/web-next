'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCourseDescriptionAndRequirementsSchema} from '@graduates/_lib/utils/courses.schema';
import {Box} from '@mantine/core';
import KbCardFormWrapperWithTitle from '@core-adapter/_lib/components/kb-card-form-wrapper-with-title/kb-card-form-wrapper-with-title';

const CourseFormDescriptionAndRequirementsSection = ({activeTab}: {activeTab: string}): React.ReactNode => {
	const t = useTranslations('courses');
	const courseDescriptionAndRequirementsSchemas = getCourseDescriptionAndRequirementsSchema({t, activeTab});

	return courseDescriptionAndRequirementsSchemas.map(({title, schema}) => (
		<KbCardFormWrapperWithTitle key={title} title={title}>
			<Box p="md">
				<KbInputsRenderer inputSchema={schema} />
			</Box>
		</KbCardFormWrapperWithTitle>
	));
};

export default CourseFormDescriptionAndRequirementsSection;
