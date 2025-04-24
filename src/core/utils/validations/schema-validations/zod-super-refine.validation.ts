/**
 * Enhances a Zod schema with additional asynchronous refinement, ensuring that the schema's validation logic
 * is always applied, even if the schema has been previously validated.
 *
 * This function wraps the given Zod schema with a base schema (`z.any()`) and uses `superRefine` to perform
 * custom asynchronous validation. Any validation issues found during the asynchronous check are reported
 * back to the context.
 *
 * @param {T} zodType - The Zod schema to refine. This is the schema that will be subjected to additional
 * asynchronous validation.
 *
 * @return {T} The refined Zod schema. This schema will always perform validation according to the provided
 * schema's rules, with any validation issues properly reported.
 *
 * @template T - A generic type parameter that extends `z.ZodTypeAny`, representing the type of the Zod schema
 * to be refined.
 *
 * @example
 * import { z } from 'zod';
 *
 */
import {z, ZodTypeAny} from 'zod';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {IJbValidationRule} from '@core/ui/components/models/validations.type';
import {VALIDATION_CONDITION} from '@core/utils/validations/schema-validations/dependency.validation';
import {FieldValues} from 'react-hook-form';
import {getTargetedPropertyValue} from '@core/utils/other/object';
import {VALIDATION_RULES} from '@core/constants/validations.constant';
import {getLocaleFromCookie} from '@core/utils/cookies';
import {formatDate} from '@core/utils/time';

export function zodAlwaysRefine<T extends z.ZodTypeAny>(zodType: T): T {
	return z.any().superRefine(async (value, ctx) => {
		const res = await zodType.safeParseAsync(value);

		if (!res.success)
			for (const issue of res.error.issues) {
				ctx.addIssue(issue);
			}
	}) as unknown as T;
}

export const addSuperRefine = ({
	zodObject,
	inputSchema,
	validation,
	fieldArrayName
}: {
	zodObject: ZodTypeAny;
	inputSchema: InputSchema;
	validation: IJbValidationRule;
	fieldArrayName?: string;
}): ZodTypeAny => {
	const {name} = inputSchema;

	return zodObject.superRefine(
		(
			data: Record<string, string | number | string[] | number[]>,
			ctx: z.RefinementCtx
		): void => {
			if (fieldArrayName) {
				const fieldValue = getFieldValue({
					fieldName: fieldArrayName,
					data
				}) as {[x: string]: unknown}[];
				fieldValue?.forEach(
					(value: {[x: string]: unknown}, index: number) => {
						const inputValue = value?.[name] as string;
						const matchFieldName = validation?.matchField;
						const {minValueGap} = validation;
						const matchedFieldValue = matchFieldName
							? (value[matchFieldName] as string)
							: '';
						if (
							VALIDATION_CONDITION[validation.rule]({
								inputValue,
								matchedFieldValue,
								minValueGap
							})
						) {
							addValidationMessage({
								ctx,
								validation,
								matchedFieldValue,
								path: `${fieldArrayName}.${index}.${name}`
							});
						}
					}
				);
			} else {
				const fieldName = name;
				const matchFieldName = validation?.matchField;
				const inputValue = getFieldValue({fieldName: fieldName, data});
				const matchedFieldValue = getFieldValue({
					fieldName: matchFieldName,
					data
				});
				const {minValueGap} = validation;
				if (
					VALIDATION_CONDITION[validation.rule]({
						inputValue: inputValue as string,
						matchedFieldValue: matchedFieldValue as string,
						minValueGap
					})
				) {
					addValidationMessage({
						ctx,
						validation,
						matchedFieldValue,
						path: fieldName
					});
				}
			}
		}
	);
};

const getFieldValue = ({
	fieldName,
	data
}: {
	fieldName?: string;
	data: FieldValues;
}): unknown => {
	return fieldName
		? fieldName.includes('.')
			? (getTargetedPropertyValue({
				object: data,
				path: fieldName
			}) as string)
			: data[fieldName]
		: (fieldName as string);
};

const addValidationMessage = ({
	ctx,
	validation,
	matchedFieldValue,
	path
}: {
	ctx: z.RefinementCtx;
	validation: IJbValidationRule;
	matchedFieldValue: unknown;
	path: string;
}): void => {
	if (
		[
			VALIDATION_RULES.DATE_EARLIER_THAN,
			VALIDATION_RULES.DATE_GREATER_THAN
		].includes(validation.rule)
	) {
		const locale = getLocaleFromCookie();
		matchedFieldValue = formatDate({
			dateString: matchedFieldValue as string,
			locale
		});
	}
	ctx.addIssue({
		code: z.ZodIssueCode.custom,
		message: matchedFieldValue
			? `${validation.message} ${validation.isWithValue ? (validation?.customMessageMethod ? `"${validation?.customMessageMethod({matchedFieldValue})}".` : matchedFieldValue) : ''}`
			: '',
		path: [...(path.includes('.') ? path.split('.') : [path])]
	});
};
