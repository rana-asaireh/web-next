import {IJbOption} from '@core/ui/components/models/input-base.interface';

export const getMultipleSelectedOptionsLabel = ({
	selectedOptionsValue,
	options
}: {
	selectedOptionsValue: string[];
	options: IJbOption[];
}): (IJbOption | undefined)[] | undefined => {
	return selectedOptionsValue?.map((option) => {
		return options.find((dropdownOption) => {
			return dropdownOption.value === option;
		});
	});
};

export const getUniqueOptions = ({
	selectOptions,
	additionalOptionsToAdd
}: {
	selectOptions: IJbOption[];
	additionalOptionsToAdd: IJbOption[];
}): IJbOption[] => {
	const uniqueOptions: Set<IJbOption> = new Set<IJbOption>();
	selectOptions.forEach((selectedOption) => {
		if (
			!additionalOptionsToAdd.find(
				(schemaOption) => schemaOption.value === selectedOption.value
			)
		) {
			uniqueOptions.add(selectedOption);
		}
	});

	return Array.from(uniqueOptions);
};

export const addUniqueOption = ({
	selectOptions,
	additionalOptionToAdd,
	selectedOptionsObject
}: {
	selectOptions: IJbOption[];
	additionalOptionToAdd: string;
	selectedOptionsObject: IJbOption[];
}): IJbOption | undefined => {
	const selectedOptionInfo = selectOptions.find(
		(option) => option.value === additionalOptionToAdd
	);
	if (selectedOptionInfo) {
		if (
			!selectedOptionsObject?.find(
				(option) => option.value === selectedOptionInfo.value
			)
		) {
			return selectedOptionInfo;
		}

		return undefined;
	}
};

export const getMultipleSelectValues = ({
	selectedOptionsObject,
	value,
	dropdownOptions
}: {
	selectedOptionsObject: IJbOption[];
	value: string[];
	dropdownOptions: IJbOption[];
}): (IJbOption | undefined)[] | undefined => {
	return selectedOptionsObject.length
		? selectedOptionsObject
		: getMultipleSelectedOptionsLabel({
			selectedOptionsValue: value,
			options: dropdownOptions
		});
};
