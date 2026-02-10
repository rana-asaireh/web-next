'use client';

import {ReactNode} from 'react';
import {Box, Text, Divider, SimpleGrid, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DependentDropdownsLevels from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';

const JobTemplatesFormSalaryScaleSection = ({
	salaryScaleLevels
}: {
	salaryScaleLevels: IDependentDropdownsItem[];
}): ReactNode => {
	const t = useTranslations('job_templates');

	return !salaryScaleLevels.length ? null : (
		<Stack mt="sm">
			<Divider />
			<Box px="md">
				<Text fw={600} mb="md">
					{t('salary_scale')}
				</Text>
				<SimpleGrid cols={{base: 1, md: 2, lg: 3}} mb="md">
					<DependentDropdownsLevels
						inputSchemaNamePrefix="salary_scale_units"
						dependentDropdownsData={salaryScaleLevels}
						dataAccessorForInputName="_id"
					/>
				</SimpleGrid>
			</Box>
		</Stack>
	);
};

export default JobTemplatesFormSalaryScaleSection;
