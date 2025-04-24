import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {InputSchema} from '@core/ui/components/models/input-base.type';

export const InviteCandidatesFormSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SELECT,
		name: 'jobPost',
		label: t('job'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		options: []
	};
};
