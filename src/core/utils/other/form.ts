import {getTargetedPropertyValue} from '@core/utils/other/object';
import {
	InputComponentProps,
	InputSchema,
	InputType
} from '@core/ui/components/models/input-base.type';
import {INPUTS_COMPONENTS_MAP} from '@/core/constants/inputs-renderer.constant';
import {FieldErrors, FieldValues, FieldError} from 'react-hook-form';
import {INPUT_PREFIX, INPUT_TYPE} from '@/core/constants/inputs.constant';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {LANGUAGES} from '@core/models/core.type';
import {ITranslations} from '@core/ui/components/models/translation.interface';
import {UserType} from '@users/_lib/models/user.type';

/**
 * Fetches data from the specified URL using core JB Fetch utility.
 * This custom hooks will be for get request on client side, if we are not able to do the request on server side and prepare form default data
 * for react hooks form default values property.
 *
 *
 * @param {schemas} - list of input schema
 * @param {formData}  - Data for the form.
 * @returns { {[key: string]: unknown} } - An object containing formated default data
 */

export const formatFormDefaultValues = ({
	inputSchemas,
	formData,
	locale,
	lookupType
}: {
	inputSchemas: InputSchema[];
	formData: {[_: string]: unknown};
	locale: LANGUAGES;
	lookupType: UserType;
}): {[key: string]: unknown} => {
	const parsedFormData: {[key: string]: unknown} = {};

	inputSchemas.forEach((schema) => {
		const valuePath = schema.valuePath;
		const value = valuePath
			? getTargetedPropertyValue({
				object: formData,
				path: valuePath
			})
			: formData[schema.name];

		if (value) {
			parsedFormData[schema.name] = formatDateValue({
				type: schema.inputType,
				value
			});
			switch (schema.inputType) {
				case INPUT_TYPE.CHECKBOX:
					formatCheckBoxValue({
						parsedFormData,
						schemaName: schema.name,
						value
					});
					break;
				case INPUT_TYPE.LOOKUP:
					formatLookupValue({
						parsedFormData,
						schemaName: schema.name,
						value,
						locale,
						lookupType
					});
					break;
			}
		}
	});

	return parsedFormData;
};

const formatDateValue = ({type, value}: {type?: string; value: unknown}) => {
	return type === 'date' ? new Date(value as string) : value;
};

export const getInputComponent = (
	jbInput?: InputType
): React.FC<InputComponentProps> | null => {
	return jbInput !== undefined
		? INPUTS_COMPONENTS_MAP[jbInput] || null
		: null;
};

export const getReactHookFormErrorMessage = ({
	errors,
	name
}: {
	errors: FieldErrors<FieldValues>;
	name: string;
}): string => {
	const isNestedObjectName = name.includes('.');
	if (isNestedObjectName) {
		return (
			getTargetedPropertyValue({object: errors, path: name}) as FieldError
		)?.message as string;
	}

	return errors?.[name]?.message as string;
};

export const removeEmptyFields = ({data}: {data: FieldValues}): void => {
	Object.entries(data).forEach(([key, value]) => {
		if (Array.isArray(value)) {
			data[key] = value.filter((val) => {
				if (typeof val === 'object') {
					return Object.values(val).every(
						(objectValue) => objectValue
					);
				}

				return val;
			});
		}
	});
};

export const prepareFormData = (
	formData: object | object[],
	locale: LANGUAGES,
	lookupType: UserType
): void => {
	if (
		Array.isArray(formData) &&
		formData?.[0] &&
		!Object.hasOwn(formData[0], 'type')
	) {
		formData.map((innerObj) =>
			convertValueFromObjectToId(innerObj, locale, lookupType)
		);
	} else {
		convertValueFromObjectToId(formData, locale, lookupType);
	}
};

function getMultipleLookupOptions({
	lookupObject,
	locale,
	lookupType
}: {
	lookupObject: (IJbOption & {
		_id: string;
		name: string;
		translations: ITranslations;
	})[];
	locale: LANGUAGES;
	lookupType: UserType;
}) {
	return lookupObject?.map((lookupValue) => {
		const lookupValueId = lookupValue?.id || lookupValue?._id;
		const lookupLabel =
			(lookupValue?.translations?.[locale]?.[lookupType] as string) ||
			lookupValue?.name;

		return {
			id: lookupValueId,
			value: lookupValueId,
			label: lookupLabel
		};
	});
}

/* eslint-disable  @typescript-eslint/no-explicit-any */
export const convertValueFromObjectToId = (
	dataObject: Record<string, any>,
	locale: LANGUAGES,
	lookupType: UserType
): void => {
	for (const key in dataObject) {
		if (Object.prototype.hasOwnProperty.call(dataObject, key)) {
			if (
				typeof dataObject[key] === 'object' &&
				dataObject[key] !== null
			) {
				const lookupObject = dataObject[key];
				// If the object has _id property, convert it to string
				if (dataObject[key]._id) {
					const lookupValueId = lookupObject._id;
					dataObject[`${key}${INPUT_PREFIX.LOOKUP_INFO}`] = [
						{
							id: lookupObject,
							value: lookupValueId,
							label:
								lookupObject?.translations?.[locale]?.[
									lookupType
								] || lookupObject?.name
						}
					];
					dataObject[key] = String(lookupValueId);
				} else {
					if (Array.isArray(dataObject[key])) {
						dataObject[`${key}${INPUT_PREFIX.LOOKUP_INFO}`] =
							getMultipleLookupOptions({
								lookupObject,
								locale,
								lookupType
							});
					}
					// Recursively process the nested object
					prepareFormData(dataObject[key], locale, lookupType);
				}
			}
		}
	}
};

const formatCheckBoxValue = ({
	parsedFormData,
	schemaName,
	value
}: {
	parsedFormData: {[key: string]: unknown};
	schemaName: string;
	value: unknown;
}) => {
	parsedFormData[schemaName] = Array.isArray(value)
		? value
		: value
			? [`${value}`]
			: [];
};
const formatLookupValue = ({
	parsedFormData,
	schemaName,
	value,
	locale,
	lookupType
}: {
	parsedFormData: {[key: string]: unknown};
	schemaName: string;
	value: unknown;
	locale: LANGUAGES;
	lookupType: UserType;
}) => {
	const selectValue = value as {
		id?: string;
		_id: string;
		name: string;
		translations: ITranslations;
	};

	parsedFormData[schemaName] = selectValue.id || selectValue._id;

	const label =
		selectValue?.translations?.[locale]?.[lookupType] || selectValue.name;
	parsedFormData[`${schemaName}${INPUT_PREFIX.LOOKUP_INFO}`] = [
		{
			id: selectValue.id || selectValue._id,
			value: selectValue.id || selectValue._id,
			label
		}
	];
};
