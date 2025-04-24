import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

// Define the input schema generator function with translations
export const getForgetPasswordInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('email'),
			name: 'email',
			placeholder: t('enter_your_email'),
			validations: [
				{
					rule: 'required'
				},
				{rule: 'email'}
			]
		}
	];
};
