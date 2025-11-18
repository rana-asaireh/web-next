import {IInputBuilderData} from '../models/input-builder/input-builder.interface';
import {InputBuilderTypes} from './input-builder/input-builder.constants';

/**
 * Default values for creating new interview extra fields
 */
export const DEFAULT_NEW_EXTRA_FIELD_FORM_DATA: IInputBuilderData = {
	type: InputBuilderTypes.TEXT_INPUT,
	label: '',
	placeholder: '',
	is_exportable: false,
	is_importable: false,
	visible_to_jobseeker: false,
	validations: {
		exists: false,
		isEmail: false,
		isFloat: false,
		isUnique: false
	},
	options: [],
	multi_select: false,
	multiple: false,
	vertical: false
};
