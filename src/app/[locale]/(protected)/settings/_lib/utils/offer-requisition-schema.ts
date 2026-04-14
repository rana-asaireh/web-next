import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getOfferRequisitionAutoApprovalSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'auto_approval',
			inputType: INPUT_TYPE.SWITCH,
			label: t('enable_auto_approval')
		},
		{
			name: 'number_of_days',
			inputType: INPUT_TYPE.NUMBER,
			label: t('auto_approval_trigger_after_days'),
			min: 1,
			disabled: true,
			isDebounced: true
		}
	];
};
