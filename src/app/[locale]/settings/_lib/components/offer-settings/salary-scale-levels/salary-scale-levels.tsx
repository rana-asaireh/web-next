import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {isNullable} from '@bloovo/web-core/utils';
import {useFormContext, useWatch} from 'react-hook-form';
import {getLevelsFormSchema} from '@settings/_lib/utils/offer-settings/salary-scale-level-schema';

export const SalaryScaleLevels = ({salaryScaleData}: {salaryScaleData?: ISalaryScaleItem[]}): React.ReactElement => {
	const t = useTranslations();
	const {setValue, getValues, control} = useFormContext();

	// Get field names first (without filtering)
	const fieldNames = salaryScaleData?.map((item) => `salary_scale_units.${item.name}`) || [];
	const watchedValues = useWatch({control, name: fieldNames});

	// Generate schemas with filtered options based on previous values
	const levelSchemas = getLevelsFormSchema({t, salaryScaleData, previousValues: watchedValues});

	const resetDependentFields = (inputName: string, schemaIndex: number) => {
		const value = getValues(inputName);
		if (isNullable({value}) && levelSchemas[schemaIndex + 1]) {
			for (let i = schemaIndex + 1; i < levelSchemas.length; i++) {
				setValue(levelSchemas[i].name, null);
			}
		}
	};

	const isFieldDisabled = (index: number): boolean => {
		if (index === 0) return false;
		const previousValue = watchedValues[index - 1];

		return previousValue === null || previousValue === undefined || previousValue === '';
	};

	return (
		<>
			{levelSchemas.map((schema, index) => (
				<KbInputsRenderer
					onInputChange={({inputName}) => resetDependentFields(inputName, index)}
					inputSchema={{...schema, disabled: isFieldDisabled(index)}}
					key={schema.name}
				/>
			))}
		</>
	);
};
