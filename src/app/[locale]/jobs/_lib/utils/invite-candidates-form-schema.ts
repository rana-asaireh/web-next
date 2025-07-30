import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const InviteCandidatesFormSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SELECT,
		SWRConfig,
		name: 'jobPost',
		label: t('job'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		options: []
	};
};
