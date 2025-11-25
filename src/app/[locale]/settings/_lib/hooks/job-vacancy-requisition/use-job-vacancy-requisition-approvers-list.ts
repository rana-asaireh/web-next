import {useEffect} from 'react';
import {useFieldArray, useFormContext, useWatch} from 'react-hook-form';
import {IUseJobVacancyRequisitionApproversListReturn} from '@settings/_lib/models/job-vacancy-requisition.interface';

export const useJobVacancyRequisitionApproversList =
	(): IUseJobVacancyRequisitionApproversListReturn => {
		const {control} = useFormContext();

		const {fields, append, remove} = useFieldArray({
			control,
			name: 'approvers'
		});

		const approversCount = useWatch({
			control,
			name: 'approversLevelsCounter'
		});

		/**
		 * @description Ensures the approvers field array count matches the current counter value.
		 * Adds or removes items dynamically to keep form data in sync.
		 */
		const updateApproversFieldArray = (): void => {
			if (approversCount == null || approversCount < 0) return;

			const currentLength = fields.length;

			if (approversCount > currentLength) {
				for (
					let index = currentLength;
					index < approversCount;
					index++
				) {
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

		useEffect(() => {
			updateApproversFieldArray();
		}, [approversCount, fields.length]);

		return {
			fields,
			approversCount
		};
	};
