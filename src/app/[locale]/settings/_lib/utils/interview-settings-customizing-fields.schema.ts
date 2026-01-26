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
	getMultipleSchema,
	getPlaceholderSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import inputBuilderValidationDate from '@settings/_lib/components/input-builder/input-builder-validation-date';
import InputBuilderTranslatedLabels from '@settings/_lib/components/input-builder/input-builder-translated-labels';

/**
 * Provides a schema mapping for the Interview Extra Fields Builder, defining the components and inputs
 * required for different input types like Text, Single Choice, and Multiple Choice.
 *
 * @param {ITranslateFunction} params.t - The translation function for UI labels.
 * @returns {IInputBuilderSchema} A schema object that maps input types to their corresponding component and input configurations.
 */
export const getInputBuilderSchemaFormInterviewSettingsCustomizingFields = ({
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
						component: InputBuilderTranslatedLabels
					},
					{
						inputSchema: getPlaceholderSchema({t})
					}
				]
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
						component: InputBuilderTranslatedLabels
					},
					{
						inputSchema: getPlaceholderSchema({t})
					}
				]
			}
		],
		[InputBuilderTypes.MULTIPLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						component: InputBuilderTranslatedLabels
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesForm
			}
		],
		[InputBuilderTypes.SINGLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						component: InputBuilderTranslatedLabels
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesForm
			}
		],
		[InputBuilderTypes.DROPDOWN_VALUES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						component: InputBuilderTranslatedLabels
					}
				]
			},
			{
				componentList: [{inputSchema: getDropdownValuesSchema({t})}]
			}
		],
		[InputBuilderTypes.DROPDOWN_LIST]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						component: InputBuilderTranslatedLabels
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
				baseComponent: InputBuilderChoicesForm
			}
		],
		[InputBuilderTypes.UPLOAD]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						component: InputBuilderTranslatedLabels
					},
					{
						inputSchema: getAcceptedFilesDropdownSchema({
							t
						})
					}
				]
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
						component: InputBuilderTranslatedLabels
					}
				]
			}
		],
		[InputBuilderTypes.PHONE]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						component: InputBuilderTranslatedLabels
					}
				]
			}
		],
		[InputBuilderTypes.TIME_PICKER]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						component: InputBuilderTranslatedLabels
					}
				]
			}
		],
		[InputBuilderTypes.EDITOR]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						component: InputBuilderTranslatedLabels
					}
				]
			}
		]
	};
};
