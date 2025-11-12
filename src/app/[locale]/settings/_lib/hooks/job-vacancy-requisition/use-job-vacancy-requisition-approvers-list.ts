import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useEffect} from 'react';
import {useFieldArray, useFormContext, useWatch} from 'react-hook-form';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IKbOption} from '@bloovo/web-core/ui';

/**
 * useJobVacancyRequisitionApproversList
 * -------------------------------------
 * Handles:
 * - Watching counter value
 * - Syncing approvers field array dynamically (add/remove)
 * - Providing formatted approver options
 */
export const useJobVacancyRequisitionApproversList = (): {
	fields: Record<'id', string>[];
	approversCount: number;
	approversList: IKbOption[];
} => {
	const {control} = useFormContext();

	const {fields, append, remove} = useFieldArray({
		control,
		name: 'approvers'
	});

	const approversCount = useWatch({
		control,
		name: 'approversLevelsCounter'
	});

	const {data: approvers} = useKbFetch<{docs: IAdminUserData[]}>({
		url: `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?status=active&page=1`
	});

	/**
	 * @description Returns mapped approver options for dropdowns.
	 */
	const getApproverOptions = ({
		approvers
	}: {
		approvers?: {docs: IAdminUserData[]};
	}): IKbOption[] =>
		approvers?.docs?.map((approver) => ({
			label: approver.full_name,
			value: approver._id,
			id: approver._id
		})) || [];

	/**
	 * @description Ensures the approvers field array count matches the current counter value.
	 * Adds or removes items dynamically to keep form data in sync.
	 */
	const updateApproversFieldArray = (): void => {
		if (approversCount == null || approversCount < 0) return;

		const currentLength = fields.length;

		if (approversCount > currentLength) {
			for (let index = currentLength; index < approversCount; index++) {
				append({approver_id: ''});
			}
		} else if (approversCount < currentLength) {
			for (
				let index = currentLength - 1;
				index >= approversCount;
				index--
			) {
				remove(index);
			}
		}
	};

	// Watch for counter changes and sync dynamically
	useEffect(() => {
		updateApproversFieldArray();
	}, [approversCount, fields.length]);

	return {
		fields,
		approversCount,
		approversList: getApproverOptions({approvers})
	};
};
