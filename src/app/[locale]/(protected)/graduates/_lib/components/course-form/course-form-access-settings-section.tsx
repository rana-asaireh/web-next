'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Flex} from '@mantine/core';
import {getCourseAccessSettingsSchema} from '@graduates/_lib/utils/courses.schema';

const CourseFormAccessSettingsSection = (): React.ReactElement => {
	const t = useTranslations('courses');
	const accessSettingsSchemas = getCourseAccessSettingsSchema({t});

	return (
		<Flex gap="md" justify="space-between">
			{accessSettingsSchemas.map((schema) => (
				<Box key={schema.name} flex={1}>
					<KbListPrimaryCard>
						<KbInputsRenderer inputSchema={schema} />
					</KbListPrimaryCard>
				</Box>
			))}
		</Flex>
	);
};

export default CourseFormAccessSettingsSection;
