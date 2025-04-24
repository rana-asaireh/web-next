import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {SALARY_LIMIT} from '@/core/constants/validations.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

export const getOfferLetterEditorSchema = (): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT_EDITOR,
			name: 'offer_letter'
		}
	];
};

export const getOfferLetterBaseSalarySchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.NUMBER,
		label: t('offer_letter_base_salary'),
		placeholder: t('enter'),
		name: 'offer_letter_base_salary',
		min: 1,
		isDebounced: true,
		max: SALARY_LIMIT
	};
};
