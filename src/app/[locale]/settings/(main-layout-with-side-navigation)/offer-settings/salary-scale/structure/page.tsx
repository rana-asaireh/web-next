'use client';

import React, {ReactNode, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {FormProvider, useForm} from 'react-hook-form';
import {Text} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {useSalaryScaleStructure} from '@settings/_lib/hooks/offer-settings/use-salary-scale-structure';
import SalaryScaleStructureForm from '@settings/_lib/components/offer-settings/salary-scale-structure/salary-scale-structure-form';
import {ISalaryScaleLevelFormValues} from '@settings/_lib/models/offer-settings/salary-scale.interface';

/**
 * SalaryScaleStructure page component.
 * Manages the salary scale levels configuration with dynamic form fields.
 *
 * @returns {ReactNode} The rendered page component.
 */
const SalaryScaleStructure = (): ReactNode => {
	const t = useTranslations('salary_scale_structure');

	const {salaryScaleLevels, isLoading, isUpdating, updateSalaryScaleLevels} = useSalaryScaleStructure();

	// Use standard useForm without Zod validation for dynamic array fields
	// The createZodSchema doesn't properly handle array fields like levels.0.name
	const methods = useForm<ISalaryScaleLevelFormValues>({
		defaultValues: {
			salaryScaleLevelsCounter: 0,
			levels: [{name: ''}]
		}
	});
	// Populate form with existing data when salary scale levels are loaded
	useEffect(() => {
		if (salaryScaleLevels?.length > 0) {
			methods.reset({
				salaryScaleLevelsCounter: salaryScaleLevels.length,
				levels: salaryScaleLevels.map((level) => ({
					name: level.name,
					id: level._id,
					order: level.order
				}))
			});
		}
	}, [salaryScaleLevels]);

	const handleSubmit = async (data: ISalaryScaleLevelFormValues): Promise<void> => {
		await updateSalaryScaleLevels(data);
	};

	return (
		<KbListPrimaryCard schema={{shadow: 'none', p: 'lg', radius: 'lg', bd: 'none'}}>
			<Text fw={500} fz={{base: 'md', sm: '20'}} mb="lg">
				{t('update_levels')}
			</Text>
			<FormProvider {...methods}>
				<SalaryScaleStructureForm isLoading={isLoading} isUpdating={isUpdating} onSubmit={handleSubmit} />
			</FormProvider>
		</KbListPrimaryCard>
	);
};

export default SalaryScaleStructure;
