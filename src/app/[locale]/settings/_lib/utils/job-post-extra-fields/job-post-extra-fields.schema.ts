import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import InputBuilderValidations from '@settings/_lib/components/input-builder/input-builder-validations';
import InputBuilderValidationLengthMinMax from '@settings/_lib/components/input-builder/input-builder-validation-length-min-max';
import InputBuilderValidationPattern from '@settings/_lib/components/input-builder/input-builder-validation-pattern';
import InputBuilderValidationNumber from '@settings/_lib/components/input-builder/input-builder-validation-number';
import InputBuilderValidationEmail from '@settings/_lib/components/input-builder/input-builder-validation-email';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import InputBuilderChoicesForm from '@settings/_lib/components/input-builder/input-builder-choices-form';
import {
	getAcceptedFilesDropdownSchema,
	getDropdownValuesSchema,
	getInputBuilderLabelInputSchema,
	getMultipleSchema,
	getPlaceholderSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import JobPostExtraFieldsBaseFields from '@settings/_lib/components/job-post-extra-fields/job-post-extra-fields-base-fields';
import inputBuilderValidationDate from '@settings/_lib/components/input-builder/input-builder-validation-date';

/**
 * Provides a schema mapping for the Question Builder, defining the components and inputs
 * required for different input types like Text, Single Choice, and Multiple Choice.
 *
 * @param {ITranslateFunction} params.t - The translation function for UI labels.
 * @param {string} params.fieldNamePrefix - Optional prefix for field names (e.g., "questions.0")
 * @returns {IInputBuilderSchema} A schema object that maps input types to their corresponding component and input configurations.
 */
export const getInputBuilderSchemaFormJobPostExtraFields = ({
	t
}: {
	t: ITranslateFunction;
}): IInputBuilderSchema => {
	return {
		[InputBuilderTypes.TEXT_INPUT]: () => [
			{
				baseComponent: InputBuilderValidations,
				componentList: [
					{
						component: InputBuilderValidationEmail
					},
					{
						component: InputBuilderValidationNumber
					},
					{
						component: InputBuilderValidationPattern
					},
					{
						component: InputBuilderValidationLengthMinMax
					}
				]
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					},
					{
						inputSchema: getPlaceholderSchema({t})
					}
				]
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.FREE_TEXT]: () => [
			{
				baseComponent: InputBuilderValidations,
				componentList: [
					{
						component: InputBuilderValidationLengthMinMax
					}
				]
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					},
					{
						inputSchema: getPlaceholderSchema({t})
					}
				]
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.MULTIPLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesForm
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.SINGLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesForm
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.DROPDOWN_VALUES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					}
				]
			},
			{
				componentList: [{inputSchema: getDropdownValuesSchema({t})}]
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.DROPDOWN_LIST]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					},
					{
						inputSchema: getPlaceholderSchema({t})
					},
					{
						inputSchema: getMultipleSchema({t})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesForm,
				baseComponentProps: {
					showVerticalInput: false
				}
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.UPLOAD]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					},
					{
						inputSchema: getAcceptedFilesDropdownSchema({
							t
						})
					}
				]
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.DATE]: () => [
			{
				baseComponent: InputBuilderValidations,
				componentList: [
					{
						component: inputBuilderValidationDate
					}
				]
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					}
				]
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.PHONE]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					}
				]
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.TIME_PICKER]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					}
				]
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		],
		[InputBuilderTypes.EDITOR]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t
						})
					}
				]
			},
			{
				baseComponent: JobPostExtraFieldsBaseFields
			}
		]
	};
};

export const getIsExportableSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'is_exportable',
		label: t('is_exportable'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getIsVisibleToJobSeekerSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'visible_to_jobseeker',
		label: t('visible_to_job_seeker'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getIsImportableSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'is_importable',
		label: t('is_importable'),
		inputType: INPUT_TYPE.SWITCH
	};
};
