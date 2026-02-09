import {useFormContext, useWatch} from 'react-hook-form';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {useLocale, useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {getLevelsFormSchema} from '@settings/_lib/utils/dynamic-levels-form/dependent-dropdowns-levels-schema';

export const useDependentDropdownsLevels = ({
	dependentDropdownsData,
	currentFieldIndex = 0,
	dataAccessorForInputName,
	inputSchemaNamePrefix
}: {
	dependentDropdownsData?: IDependentDropdownsItem[];
	currentFieldIndex?: number;
	inputSchemaNamePrefix: string;
	dataAccessorForInputName: string;
}): {
	levelSchemas: InputSchema[];
	resetDependentFields: ({currentFieldIndex}: {currentFieldIndex: number}) => void;
	valueOfPreviousField: string;
} => {
	const {setValue, control} = useFormContext();
	const t = useTranslations('core');
	const locale = useLocale();
	// Get field names first (without filtering)
	const fieldNames = dependentDropdownsData?.map((item) => item.name) || [];
	const watchedValues = useWatch({control, name: fieldNames});

	// Generate schemas with filtered options based on previous values
	const levelSchemas = getLevelsFormSchema({
		t,
		dependentDropdownsData,
		previousValues: watchedValues,
		locale,
		inputSchemaNamePrefix,
		dataAccessorForInputName
	});
	const previousFieldName = levelSchemas[currentFieldIndex - 1]?.name;
	const valueOfPreviousField = useWatch({control, name: previousFieldName});
	const resetDependentFields = ({currentFieldIndex}: {currentFieldIndex: number}) => {
		if (levelSchemas[currentFieldIndex + 1]) {
			for (
				let levelSchemaIndex = currentFieldIndex + 1;
				levelSchemaIndex < levelSchemas.length;
				levelSchemaIndex++
			) {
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
