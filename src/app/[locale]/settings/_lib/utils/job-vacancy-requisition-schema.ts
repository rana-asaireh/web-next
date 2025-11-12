import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getJobVacancyRequisitionApproversCounterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'approversLevelsCounter',
		label: t('number_of_approvers'),
		inputType: INPUT_TYPE.NUMBER,
		min: 0,
		validations: [{rule: 'required'}]
	};
};

export const getJobVacancyRequisitionApproverSchema = ({
	t,
	index,
	approversList
}: {
	t: ITranslateFunction;
	index: number;
	approversList: IKbOption[];
}): InputSchema => ({
	name: `approvers.${index}.approver_id`,
	label: t('approver_with_count', {count: index + 1}),
	inputType: INPUT_TYPE.DROPDOWN,
	multiselect: true,
	searchable: true,
	options: () => approversList,
	SWRConfig
});
