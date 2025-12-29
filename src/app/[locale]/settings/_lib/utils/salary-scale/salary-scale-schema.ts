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
		placeholder: t('level_name')
	};
};

/**
 * Creates and returns an array of `InputSchema` for the salary scale structure form.
 *
 * @param {ITranslateFunction} params.t - The translation function used for labels.
 * @param {number} params.levelsCount - The number of levels to generate schemas for.
 * @returns {InputSchema[]} An array of `InputSchema` objects for the form.
 */
export const getSalaryScaleStructureSchema = ({
	t,
	levelsCount
}: {
	t: ITranslateFunction;
	levelsCount: number;
}): InputSchema[] => {
	const schemas: InputSchema[] = [];

	for (let i = 0; i < levelsCount; i++) {
		schemas.push(getLevelNameSchema({t, index: i}));
	}

	return schemas;
};
