import {useEffect, useState} from 'react';
import {useWatch, UseFormReturn, FieldValues} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {getOfferRequisitionAutoApprovalSchema} from '@settings/_lib/utils/offer-requisition-schema';
import {ITranslateFunction} from '@bloovo/web-core/models';
import useOfferRequisition from './use-offer-requisition';
import {kbFetch} from '@bloovo/web-core/utils';
import {OFFER_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';

export const useOfferRequisitionAutoApproval = ({
	t,
	methods
}: {
	t: ITranslateFunction;
	methods: UseFormReturn<FieldValues>;
}): {schema: InputSchema[]} => {
	const {offerRequisitionData, isLoading} = useOfferRequisition();
	const baseSchema = getOfferRequisitionAutoApprovalSchema({t});
	const [schema, setSchema] = useState<InputSchema[]>(baseSchema);
	const {auto_approve, number_of_days} = offerRequisitionData || {};

	// watch live form values
	const autoApprovalToggleValue = useWatch({
		control: methods.control,
		name: 'auto_approval'
	});

	const autoApprovalDaysNumber = useWatch({
		control: methods.control,
		name: 'number_of_days'
	});

	// Load backend values → reset form (this will fire useWatch)
	useEffect(() => {
		if (isLoading) return;
		methods.reset({
			auto_approval: auto_approve,
			number_of_days: number_of_days
		});
	}, [isLoading]);

	useEffect(() => {
		if (isLoading) return;

		// Update schema (no API logic inside)
		setSchema((prev) => {
			const updated = [...prev];
			updated[1] = {...updated[1], disabled: !autoApprovalToggleValue};

			return updated;
		});

		if (autoApprovalToggleValue === undefined || autoApprovalDaysNumber === undefined) {
			return;
		}

		// Protect from initial load automatically using PURE comparison
		const approvalChanged = autoApprovalToggleValue !== auto_approve;
		const daysChanged = autoApprovalDaysNumber !== number_of_days;

		// If nothing changed vs backend → don't update API
		if (!approvalChanged && !daysChanged) return;

		handleAutoApprovalChanged();
	}, [autoApprovalToggleValue, autoApprovalDaysNumber, isLoading]);

	const handleAutoApprovalChanged = async () => {
		await kbFetch(OFFER_REQUISITION_API_LINKS.UPDATE_OFFER_REQUISITION, {
			method: 'PUT',
			payload: {
				...offerRequisitionData,
				auto_approve: !!autoApprovalToggleValue,
				number_of_days: autoApprovalDaysNumber
			}
		});
	};

	return {schema};
};
