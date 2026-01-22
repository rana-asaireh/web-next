import React from 'react';
import {useTranslations} from 'next-intl';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {useFormContext, useWatch} from 'react-hook-form';
import {getLevelsFormSchema} from '@settings/_lib/utils/offer-settings/salary-scale-level-schema';
import {SalaryScaleLevelsItem} from '@settings/_lib/components/offer-settings/salary-scale-levels/salary-scale-levels-item';

export const SalaryScaleLevels = ({salaryScaleData}: {salaryScaleData?: ISalaryScaleItem[]}): React.ReactElement => {
	const t = useTranslations('core');
	const {setValue, control} = useFormContext();

	// Get field names first (without filtering)
	const fieldNames = salaryScaleData?.map((item) => item.name) || [];
	const watchedValues = useWatch({control, name: fieldNames});

	// Generate schemas with filtered options based on previous values
	const levelSchemas = getLevelsFormSchema({t, salaryScaleData, previousValues: watchedValues});

	const resetDependentFields = ({index}: {index: number}) => {
		if (levelSchemas[index + 1]) {
			for (let i = index + 1; i < levelSchemas.length; i++) {
				setValue(levelSchemas[i].name, null);
			}
		}
	};

	return (
		<>
			{levelSchemas.map((schema, index) => (
				<SalaryScaleLevelsItem
					schema={schema}
					index={index}
					resetDependentFields={resetDependentFields}
					previousSchema={levelSchemas[index - 1]}
					key={schema.name}
				/>
			))}
		</>
	);
};
