import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

/**
 * Creates and returns an `InputSchema` for the level name text input field.
 *
 * @param {ITranslateFunction} params.t - The translation function used for labels.
 * @param {number} params.index - The index of the level in the array.
 * @returns {InputSchema} An `InputSchema` object configured for a text input.
 */
export const getLevelNameSchema = ({t, index}: {t: ITranslateFunction; index: number}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		label: `${t('level_with_number', {number: index + 1})}`,
		name: `levels.${index}.name`,
		placeholder: t('level_name'),
		validations: [{rule: 'required'}]
	};
};
