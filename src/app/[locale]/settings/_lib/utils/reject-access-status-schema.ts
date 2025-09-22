import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';

// Define the input schema generator function with translations
export const getRejectAccessStatusInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			autosize: true,
			resize: 'vertical',
			label: t('reason'),
			name: 'reason',
			placeholder: t('enter'),
			validations: [
				{rule: 'required'},
				{rule: 'min', value: 10},
				{rule: 'max', value: 256}
			],
			minRows: 3
		}
	];
};
