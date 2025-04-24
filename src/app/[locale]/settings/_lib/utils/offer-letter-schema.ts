import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

export const getOfferLetterNameSchema = ({
	t,
	disabled
}: {
	t: ITranslateFunction;
	disabled?: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		label: t('offer_letter_name'),
		name: 'name',
		placeholder: t('enter'),
		disabled,
		validations: [
			{
				rule: 'required'
			}
		]
	};
};

export const getOfferLetterEditorSchema = ({
	t,
	disabled = false
}: {
	t: ITranslateFunction;
	disabled?: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT_EDITOR,
		name: 'content',
		disabled,
		validations: [
			{
				rule: 'required'
			},
			{
				rule: 'min',
				value: 50,
				message: t('offer_letter_content_min_validation', {min: 50})
			}
		]
	};
};
