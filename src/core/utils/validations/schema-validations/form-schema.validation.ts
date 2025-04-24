'use client';

import {AnyZodObject, z, ZodTypeAny} from 'zod';
import {IJbValidationRule} from '@core/ui/components/models/validations.type';
import {
	DEFAULT_VALIDATION_MESSAGES,
	DEPENDENCY_VALIDATIONS,
	EXPERIENCE_LIMIT,
	SALARY_LIMIT,
	TEXT_LIMIT,
	VALIDATION_RULES,
	validationMethods,
	validationMethodsRefine
} from '@/core/constants/validations.constant';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {useTranslations} from 'next-intl';
import {FieldValues, UseFormTrigger} from 'react-hook-form';
import {IJbSelect} from '@core/ui/components/jb-inputs/jb-select/models/jb-select.interface';
import {
	HandleDefaultValidationMessage,
	isPhoneValid
} from './shared-validations-methods.validation';
import {VALIDATION_CONDITION} from '@core/utils/validations/schema-validations/dependency.validation';
import {
	addSuperRefine,
	zodAlwaysRefine
} from '@core/utils/validations/schema-validations/zod-super-refine.validation';

/**
 * Creates the base Zod schema based on the input type.
 * @param field - The input schema to create the base schema for.
 * @param ignoredValidationRules
 * @param fieldsToPreserveValidation
 * @returns {ZodTypeAny} - The base Zod schema.
 */
const CreateBaseSchema = (
	field: InputSchema,
	ignoredValidationRules?: string[],
	fieldsToPreserveValidation?: string[]
): ZodTypeAny => {
	const t = useTranslations('core');
	const defaultMessages = {
		required_error: t('required_validation'),
		invalid_type_error: t('invalid_type_validation'),
		max_length_error: (textLimit: number) =>
			t('this_field_must_be_between_characters', {textLimit})
	};
	const textLimit = field.textLimit || TEXT_LIMIT;

	switch (field.inputType) {
		case INPUT_TYPE.TEXT:
			return z
				.string(defaultMessages)
				.trim()
				.max(textLimit, defaultMessages.max_length_error(textLimit));
		case INPUT_TYPE.TEXT_EDITOR:
			return z.string(defaultMessages).trim();
		case INPUT_TYPE.TEXT_AREA:
		case INPUT_TYPE.PASSWORD:
			return z.string(defaultMessages);
		case INPUT_TYPE.CHECKBOX:
			return z.array(z.string(), defaultMessages);
		case INPUT_TYPE.RADIO:
			return z.string(defaultMessages);
		case INPUT_TYPE.NUMBER:
			return z.union([
				z.string(defaultMessages),
				z.number(defaultMessages).int({message: t('int_validation')}),
				z.undefined(defaultMessages),
				z.null(defaultMessages)
			]);
		case INPUT_TYPE.SWITCH:
			return z.boolean(defaultMessages);
		case INPUT_TYPE.RANGE_SLIDER:
			return z.array(z.number(), defaultMessages).length(2, {
				message: DEFAULT_VALIDATION_MESSAGES.INVALID_TYPE({t})
			});
		case INPUT_TYPE.SELECT:
			return (field as IJbSelect).multiselect
				? z.union([
					z.array(z.string(), defaultMessages),
					z.null(defaultMessages)
				])
				: z.union([z.string(defaultMessages), z.null(defaultMessages)]);
		case INPUT_TYPE.SIMPLE_CALENDAR:
			return z.union([
				z.date(defaultMessages),
				z.array(z.date(defaultMessages)),
				z.null(defaultMessages)
			]);
		case INPUT_TYPE.FILE_UPLOAD:
			return z.union([
				z.string(defaultMessages),
				z.null(defaultMessages)
			]);
		case INPUT_TYPE.DATE_PICKER:
			return z.union([
				z.null(defaultMessages),
				z.string(defaultMessages),
				z.date(defaultMessages)
			]);
		case INPUT_TYPE.TIME_PICKER:
			return z.string(defaultMessages);
		case INPUT_TYPE.URL:
			return z.union([
				z.literal(''),
				z
					.string()
					.trim()
					.max(textLimit, defaultMessages.max_length_error(textLimit))
					.url({message: t('url_validation')})
			]);
		case INPUT_TYPE.PHONE:
			return z
				.string(defaultMessages)
				.refine((phone) => isPhoneValid({phone}), {
					message: DEFAULT_VALIDATION_MESSAGES.PHONE({t})
				});
		case INPUT_TYPE.COMPOSITE: {
			const fieldArrayFieldsObject = prepareCompositeFieldObject({
				field,
				fieldsToPreserveValidation,
				ignoredValidationRules
			});

			return z.array(z.object(fieldArrayFieldsObject));
		}
		default:
			return z.any();
	}
};

/**
 * Applies the validations to the Zod schema based on the field's validation rules.
 * @param schema - The Zod schema to apply validations to.
 * @param field - The input schema with validation rules.
 * @param ignoredValidationRules - List of Validations that needs to be skipped.
 * @param fieldsToPreserveValidation - Fields that will run the ignoredValidationRules
 * @returns {ZodTypeAny} - The Zod schema with applied validations.
 */
const ApplyValidations = (
	schema: ZodTypeAny,
	field: InputSchema,
	ignoredValidationRules?: string[],
	fieldsToPreserveValidation?: string[]
): ZodTypeAny => {
	const t = useTranslations('core');
	// Check if 'required' validation exists
	const isRequiredInput = field?.validations?.some(
		(validation) => validation.rule === 'required'
	);
	const salaryLimitMessage = t('value_should_be_max_or_less', {
		value: SALARY_LIMIT
	});
	const experienceLimitMessage = t('value_should_be_max_or_less', {
		value: EXPERIENCE_LIMIT
	});

	field?.validations?.forEach((validation) => {
		const shouldSkipValidationRule = !!(
			ignoredValidationRules?.includes(validation.rule) &&
			!fieldsToPreserveValidation?.includes(field.name)
		);
		const rule = validationMethods[validation.rule];
		type schemaType = z.infer<typeof schema>;
		const message =
			validation?.message || HandleDefaultValidationMessage(validation);

		if (rule && typeof (schema as schemaType)[rule] === 'function') {
			if (validation.value !== undefined) {
				// validationMethods that need a value to validate on it
				schema = (schema as schemaType)[rule](validation.value, {
					message
				});
			} else {
				// validationMethods that do not need a value to validate on it
				schema = (schema as schemaType)[rule]({
					message
				});
			}
		} else if (validationMethodsRefine[validation.rule]) {
			// validationMethods with custom validation
			schema = validationMethodsRefine[validation.rule](
				schema,
				validation,
				t,
				shouldSkipValidationRule
			);
		} else if (validation.rule === VALIDATION_RULES.SALARY_LIMIT) {
			schema = schema.refine(
				(value) => {
					return value <= SALARY_LIMIT;
				},
				{
					message: salaryLimitMessage
				}
			);
		} else if (validation.rule === VALIDATION_RULES.EXPERIENCE_LIMIT) {
			schema = schema.refine(
				(value) => {
					return value <= EXPERIENCE_LIMIT;
				},
				{
					message: experienceLimitMessage
				}
			);
		}

		// Check if the rule is one of the ignored rules and is not one of the ignored field
		// if true then Skip validation by using `z.any()
		if (shouldSkipValidationRule) {
			schema = z.any();
		}
	});

	if (!isRequiredInput) {
		// let the schema optional if no 'required' validation is found
		schema = schema.optional();
	}

	return schema;
};

/**
 * Creates the validation schema for a given field.
 * @param field - The input schema to create the validation schema for.
 * @param ignoredValidationRules - List of Validations that needs to be skipped.
 * @param fieldsToPreserveValidation - Fields that will run the ignoredValidationRules
 * @returns {ZodTypeAny} - The validation schema.
 */
const createValidationSchema = (
	field: InputSchema,
	ignoredValidationRules?: string[],
	fieldsToPreserveValidation?: string[]
): ZodTypeAny => {
	let schema = CreateBaseSchema(
		field,
		ignoredValidationRules,
		fieldsToPreserveValidation
	);

	if (field.validations) {
		schema = ApplyValidations(
			schema,
			field,
			ignoredValidationRules,
			fieldsToPreserveValidation
		);
	} else {
		schema = schema.optional();
	}

	return schema;
};

/**
 * Adds matching fields validation to the Zod schema.
 * @param zodObject - The Zod schema object.
 * @param inputSchema - The input schema with validation rules.
 * @param compositeName
 * @returns {ZodTypeAny} - The Zod schema with matching fields validation.
 */
const addMatchingFieldsValidation = (
	zodObject: ZodTypeAny,
	inputSchema: InputSchema,
	compositeName?: string
): ZodTypeAny => {
	inputSchema?.validations?.forEach((validation) => {
		if (VALIDATION_CONDITION[validation.rule]) {
			zodObject = addSuperRefine({
				zodObject,
				inputSchema,
				validation,
				fieldArrayName: compositeName
			});
		}
	});

	return zodObject;
};

/**
 * Creates the Zod schema based on the input schema.
 * @param params - The parameters including input schema and flag for matching fields validation.
 * @param ignoredValidationRules - List of Validations that needs to be skipped.
 * @param fieldsToPreserveValidation - Fields that will run the ignoredValidationRules
 * @returns {ZodTypeAny} - The created Zod schema.
 */
export function createZodSchema({
	inputSchema,
	validateDependencyFields = false,
	ignoredValidationRules = [],
	fieldsToPreserveValidation = []
}: {
	inputSchema: InputSchema[];
	validateDependencyFields?: boolean;
	ignoredValidationRules?: string[];
	fieldsToPreserveValidation?: string[];
}): ZodTypeAny {
	const shape: Record<string, ZodTypeAny> = {};

	// Loop through the input schema to create Zod validation schema for each input
	inputSchema?.forEach((input) => {
		const keys = input.name.split('.');
		const validationSchema = createValidationSchema(
			input,
			ignoredValidationRules,
			fieldsToPreserveValidation
		);
		addToShape({shape, keys, schema: validationSchema});
	});

	let zodObject: ZodTypeAny = zodAlwaysRefine(z.object(shape));
	// Validate if 2 fields are matched
	if (validateDependencyFields) {
		inputSchema?.forEach((input) => {
			if (input?.children?.length) {
				return input?.children?.forEach((child) => {
					zodObject = checkIfShouldAddValidation({
						zodObject,
						input: child,
						compositeName: `${input.name}`
					});
				});
			}
			zodObject = checkIfShouldAddValidation({zodObject, input});
		});
	}

	return zodObject;
}

/**
 * Handles if the input is required to show asterisk .
 * @param params - The parameter is schema validation.
 * @returns {boolean} - returns true if required and false if optional.
 */
export const isRequiredField = ({
	validations
}: {
	validations?: IJbValidationRule[];
}): boolean => {
	return !!validations?.some((validation: IJbValidationRule) => {
		return validation.rule === 'required';
	});
};

const prepareCompositeFieldObject = ({
	field,
	ignoredValidationRules,
	fieldsToPreserveValidation
}: {
	field: InputSchema;
	ignoredValidationRules?: string[];
	fieldsToPreserveValidation?: string[];
}) => {
	const compositeFieldsObject: {[key: string]: ZodTypeAny} = {};
	field?.children?.forEach((input) => {
		let schema = CreateBaseSchema(
			input,
			ignoredValidationRules,
			fieldsToPreserveValidation
		);
		const isRequired = isRequiredField({
			validations: input.validations
		});
		if (input.validations) {
			schema = ApplyValidations(
				schema,
				input,
				ignoredValidationRules,
				fieldsToPreserveValidation
			);
			addMatchingFieldsValidation(schema, input);
		}
		if (!isRequired) {
			schema = schema.optional();
		}
		compositeFieldsObject[input.name] = schema;
	});

	return compositeFieldsObject;
};

export const handleValidationTrigger = ({
	name,
	validations,
	trigger
}: {
	name: string;
	validations?: IJbValidationRule[];
	trigger?: UseFormTrigger<FieldValues>;
}): void => {
	if (trigger) {
		// Check for 'match' validation rule
		validations?.forEach((validation) => {
			if (
				DEPENDENCY_VALIDATIONS.includes(validation.rule) &&
				validation.matchField
			) {
				trigger([name, validation.matchField]);
			}
		});
	}
};

/**
 * Handles adding schema validation to zod shape.
 * @param {shape} - The parameter is schema validation.
 * @param {keys} - The parameter is splitted version of the field name ex: 'jobInformation.title'  =>
 * keys = ['jobInformation','title'].
 * @param {schema} - The parameter is schema validation.
 * @returns {ZodTypeAny} - returns Zod of Type any .
 */
export const addToShape = ({
	shape,
	keys,
	schema
}: {
	shape: Record<string, ZodTypeAny>;
	keys: string[];
	schema: ZodTypeAny;
}): ZodTypeAny => {
	const [firstKey, ...restKeys] = keys;

	if (restKeys.length === 0) {
		shape[firstKey] = schema;
	} else {
		shape[firstKey] = shape[firstKey] || z.object({});
		shape[firstKey] = (shape[firstKey] as AnyZodObject).extend({
			[restKeys[0]]: addToShape({
				shape: (shape[firstKey] as AnyZodObject).shape,
				keys: restKeys,
				schema
			})
		});
	}

	return shape[firstKey];
};

/**
 * Creates the Zod schema based on the visible fields.
 * @param params - The parameters including input schema, visible fields, and flag for matching fields validation.
 * @returns {ZodTypeAny} - The created Zod schema for the visible fields.
 */
export function createZodSchemaForVisibleFields({
	inputSchema,
	validateDependencyFields = false,
	visibleFields = []
}: {
	inputSchema: InputSchema[];
	validateDependencyFields?: boolean;
	visibleFields?: string[];
}): ZodTypeAny {
	const shape: Record<string, ZodTypeAny> = {};

	// Loop through the input schema and apply validations only to visible fields
	inputSchema?.forEach((input) => {
		const keys = input.name.split('.');
		const validationSchema = createValidationSchema(input);
		if (visibleFields?.includes(input.name)) {
			addToShape({shape, keys, schema: validationSchema});
		}
	});

	let zodObject: ZodTypeAny = zodAlwaysRefine(z.object(shape));

	// Validate if 2 fields are matched
	if (validateDependencyFields) {
		inputSchema?.forEach((input) => {
			if (input?.children?.length) {
				return input?.children?.forEach((child) => {
					zodObject = checkIfShouldAddValidation({
						zodObject,
						input: child,
						compositeName: `${input.name}`
					});
				});
			}
			if (visibleFields?.includes(input.name)) {
				zodObject = checkIfShouldAddValidation({zodObject, input});
			}
		});
	}

	return zodObject;
}

const checkIfShouldAddValidation = ({
	zodObject,
	input,
	compositeName
}: {
	zodObject: Readonly<ZodTypeAny>;
	input: InputSchema;
	compositeName?: string;
}) => {
	if (
		input?.validations?.some((validation) =>
			DEPENDENCY_VALIDATIONS.includes(validation.rule)
		)
	) {
		return addMatchingFieldsValidation(zodObject, input, compositeName);
	}

	return zodObject;
};
