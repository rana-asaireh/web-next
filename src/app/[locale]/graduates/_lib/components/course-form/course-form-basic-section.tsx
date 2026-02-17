'use client';

import React from 'react';
import {Box, SimpleGrid} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCourseBasicDetailsSchema} from '@graduates/_lib/utils/courses.schema';

const CourseFormBasicSection = ({
	isDefaultLanguage,
	activeTab
}: {
	isDefaultLanguage?: boolean;
	activeTab: string;
}): React.ReactElement => {
	const t = useTranslations('courses');
	const locale = useLocale();
	const basicDetailsSchema = getCourseBasicDetailsSchema({t, locale, isDefaultLanguage, activeTab});

	return (
		<Box>
			<SimpleGrid cols={{base: 1, md: 2, lg: 3, xl: 4}}>
				{basicDetailsSchema.map((inputSchema) => (
					<Box key={inputSchema.name}>
						<KbInputsRenderer inputSchema={inputSchema} />
					</Box>
				))}
			</SimpleGrid>
		</Box>
	);
};

export default CourseFormBasicSection;
