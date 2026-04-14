'use client';

import React from 'react';
import {Box, Flex, SimpleGrid, Text} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {
	getJobTemplateBasicDetailsSchema,
	getJobTemplateExperienceSchema
} from '@jobs/_lib/utils/job-templates/job-templates-schema';

const JobTemplatesFormBasicSection = ({
	isDefaultLanguage,
	activeTab
}: {
	isDefaultLanguage?: boolean;
	activeTab: string;
}): React.ReactElement => {
	const t = useTranslations('job_templates');
	const locale = useLocale();
	const basicDetailsSchema = getJobTemplateBasicDetailsSchema({t, locale, isDefaultLanguage, activeTab});
	const experienceSchema = getJobTemplateExperienceSchema({t});

	return (
		<Box>
			<SimpleGrid cols={{base: 1, md: 2, lg: 1, xl: 3}}>
				{basicDetailsSchema.map((inputSchema) => (
					<Box key={inputSchema.name}>
						<KbInputsRenderer inputSchema={inputSchema} />
					</Box>
				))}
				{isDefaultLanguage && (
					<Box>
						<Text c="#000000" mb="xs">
							{t('years_of_experience')}
						</Text>
						<Flex gap="md">
							{experienceSchema.map((inputSchema) => (
								<Box key={inputSchema.name} flex={1}>
									<KbInputsRenderer
										inputSchema={{
											...inputSchema
										}}
									/>
								</Box>
							))}
						</Flex>
					</Box>
				)}
			</SimpleGrid>
		</Box>
	);
};

export default JobTemplatesFormBasicSection;
