'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {ISalaryScaleLevel} from '@settings/_lib/models/benefits-and-deductions.interface';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import DependentDropdownsLevels from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {getBenefitsAndDeductionsMainInputsSchema} from '@settings/_lib/utils/benefits-and-deductions.schema';

export const BenefitsAndDeductionsFormMainInputs = ({
	salaryScaleLevels
}: {
	salaryScaleLevels: ISalaryScaleLevel[];
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const locale = useLocale();
	const inputSchemas = getBenefitsAndDeductionsMainInputsSchema({t, locale});

	return (
		<KbListPrimaryCard>
			<Stack gap="md" pb="lg">
				{inputSchemas.map((inputSchema) => (
					<KbInputsRenderer key={inputSchema.name} inputSchema={inputSchema} />
				))}
				{salaryScaleLevels.length > 0 && (
					<DependentDropdownsLevels
						dependentDropdownsData={(salaryScaleLevels || []) as IDependentDropdownsItem[]}
						inputSchemaNamePrefix="salary_scale_units"
						dataAccessorForInputName="_id"
					/>
				)}
			</Stack>
		</KbListPrimaryCard>
	);
};
