import {useFormContext, useWatch} from 'react-hook-form';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {getLevelsFormSchema} from '@settings/_lib/utils/dynamic-levels-form/dependent-dropdowns-levels-schema';

export const useDependentDropdownsLevels = ({
	dependentDropdownsData,
	previousSchemaName
}: {
	dependentDropdownsData?: IDependentDropdownsItem[];
	previousSchemaName?: string | null;
}): {
	levelSchemas: InputSchema[];
	resetDependentFields: ({index}: {index: number}) => void;
	isFieldDisabled: () => boolean;
} => {
	const {setValue, control, getValues} = useFormContext();
	const t = useTranslations('core');

	// Get field names first (without filtering)
	const fieldNames = dependentDropdownsData?.map((item) => item.name) || [];
	const watchedValues = useWatch({control, name: fieldNames});

	// Generate schemas with filtered options based on previous values
	const levelSchemas = getLevelsFormSchema({t, dependentDropdownsData, previousValues: watchedValues});

	const resetDependentFields = ({index}: {index: number}) => {
		if (levelSchemas[index + 1]) {
			for (let levelSchemaIndex = index + 1; levelSchemaIndex < levelSchemas.length; levelSchemaIndex++) {
				setValue(levelSchemas[levelSchemaIndex].name, null);
			}
		}
	};
	const isFieldDisabled = () => {
		if (!previousSchemaName) return false;
		const value = getValues(previousSchemaName);

		return !value;
	};

	return {
		levelSchemas,
		resetDependentFields,
		isFieldDisabled
	};
};
