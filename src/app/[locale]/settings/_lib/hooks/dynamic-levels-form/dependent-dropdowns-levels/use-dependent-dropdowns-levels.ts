import {useFormContext, useWatch} from 'react-hook-form';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {getLevelsFormSchema} from '@settings/_lib/utils/dynamic-levels-form/dependent-dropdowns-levels-schema';

export const useDependentDropdownsLevels = ({
	dependentDropdownsData,
	index = 0
}: {
	dependentDropdownsData?: IDependentDropdownsItem[];
	index?: number;
}): {
	levelSchemas: InputSchema[];
	resetDependentFields: ({index}: {index: number}) => void;
	valueOfPreviousField: string;
} => {
	const {setValue, control} = useFormContext();
	const t = useTranslations('core');

	// Get field names first (without filtering)
	const fieldNames = dependentDropdownsData?.map((item) => item.name) || [];
	const watchedValues = useWatch({control, name: fieldNames});
	// Generate schemas with filtered options based on previous values
	const levelSchemas = getLevelsFormSchema({t, dependentDropdownsData, previousValues: watchedValues});

	const valueOfPreviousField = useWatch({control, name: levelSchemas[index - 1]?.name});
	const resetDependentFields = ({index}: {index: number}) => {
		if (levelSchemas[index + 1]) {
			for (let levelSchemaIndex = index + 1; levelSchemaIndex < levelSchemas.length; levelSchemaIndex++) {
				setValue(levelSchemas[levelSchemaIndex].name, null);
			}
		}
	};

	return {
		levelSchemas,
		resetDependentFields,
		valueOfPreviousField
	};
};
