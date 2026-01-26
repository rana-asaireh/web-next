import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {useFormContext, useWatch} from 'react-hook-form';
import {DependentDropdownsLevelsItem} from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels-item';
import {getLevelsFormSchema} from '@settings/_lib/utils/dynamic-levels-form/dependent-dropdowns-levels';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';

const DependentDropdownsLevels = ({salaryScaleData}: {salaryScaleData?: IDependentDropdownsItem[]}): ReactNode => {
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
				<DependentDropdownsLevelsItem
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

export default DependentDropdownsLevels;
