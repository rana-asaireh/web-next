import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '../constants/api';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';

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
	index
}: {
	t: ITranslateFunction;
	index: number;
}): InputSchema => ({
	name: `approvers.${index}.approver_id`,
	label: t('approver_with_count', {count: index + 1}),
	inputType: INPUT_TYPE.DROPDOWN,
	multiselect: true,
	dropdownConfig: {
		api: `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?status=active`,
		searchTermKey: 'name'
	},
	options: ({data}) => {
		return (
			data?.map((approver) => ({
				label: (approver as IAdminUserData).full_name,
				value: (approver as IAdminUserData)._id,
				id: (approver as IAdminUserData)._id
			})) || []
		);
	},
	SWRConfig
});
