'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCourseDescriptionAndRequirementsSchema} from '@courses/_lib/utils/courses.schema';
import CardWrapperWithTitle from '@courses/_lib/components/card-wrapper-with-title/card-wrapper-with-title';
import {Box} from '@mantine/core';

const CourseFormDescriptionAndRequirementsSection = ({activeTab}: {activeTab: string}): React.ReactNode => {
	const t = useTranslations('courses');
	const courseDescriptionAndRequirementsSchemas = getCourseDescriptionAndRequirementsSchema({t, activeTab});

	return courseDescriptionAndRequirementsSchemas.map(({title, schema}) => (
		<CardWrapperWithTitle key={title} title={title}>
			<Box p="md">
				<KbInputsRenderer inputSchema={schema} />
			</Box>
		</CardWrapperWithTitle>
	));
};

export default CourseFormDescriptionAndRequirementsSection;
