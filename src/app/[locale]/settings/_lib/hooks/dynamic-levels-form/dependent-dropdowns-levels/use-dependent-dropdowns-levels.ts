import {useFormContext, useWatch} from 'react-hook-form';
import {getLevelsFormSchema} from '@settings/_lib/utils/dynamic-levels-form/dependent-dropdowns-levels';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';

export const useDependentDropdownsLevels = ({
	dependentDropdownsData
}: {
	dependentDropdownsData?: IDependentDropdownsItem[];
}): {
	levelSchemas: InputSchema[];
	resetDependentFields: ({index}: {index: number}) => void;
} => {
	const {setValue, control} = useFormContext();
	const t = useTranslations('core');

	// Get field names first (without filtering)
	const fieldNames = dependentDropdownsData?.map((item) => item.name) || [];
	const watchedValues = useWatch({control, name: fieldNames});

	// Generate schemas with filtered options based on previous values
	const levelSchemas = getLevelsFormSchema({t, dependentDropdownsData, previousValues: watchedValues});

	const resetDependentFields = ({index}: {index: number}) => {
		if (levelSchemas[index + 1]) {
			for (let i = index + 1; i < levelSchemas.length; i++) {
				setValue(levelSchemas[i].name, null);
			}
		}
	};

	return {
		levelSchemas,
		resetDependentFields
	};
};
