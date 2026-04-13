import {useEffect, useMemo} from 'react';
import {useWatch, UseFormReturn, FieldValues} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {getOfferRequisitionAutoApprovalSchema} from '@settings/_lib/utils/offer-requisition-schema';
import {ITranslateFunction} from '@bloovo/web-core/models';
import useOfferRequisition from './use-offer-requisition';
import useOfferRequisitionActions from './use-offer-requisition-actions';

export const useOfferRequisitionAutoApproval = ({
	t,
	methods
}: {
	t: ITranslateFunction;
	methods: UseFormReturn<FieldValues>;
}): {schema: InputSchema[]} => {
	const {offerRequisitionData, isLoading} = useOfferRequisition();
	const {onSubmit} = useOfferRequisitionActions({});
	// watch live form values
	const autoApprovalToggleValue = useWatch({
		control: methods.control,
		name: 'auto_approval'
	});

	const baseSchema = getOfferRequisitionAutoApprovalSchema({t});
	const {auto_approve, number_of_days} = offerRequisitionData || {};
	const autoApprovalDaysNumber = useWatch({
		control: methods.control,
		name: 'number_of_days'
	});

	// Memoize schema based on autoApprovalToggleValue
	const schema = useMemo<InputSchema[]>(() => {
		if (autoApprovalToggleValue === true) {
			return baseSchema;
		}

		// Only show the toggle when auto approval is off
		return [baseSchema[0]];
	}, [autoApprovalToggleValue, baseSchema]);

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

		if (autoApprovalToggleValue === undefined || autoApprovalDaysNumber === undefined) {
			return;
		}

		const approvalChanged = autoApprovalToggleValue !== auto_approve;
		const daysChanged = autoApprovalDaysNumber !== number_of_days;

		// If nothing changed vs backend → don't update API
		if (!approvalChanged && !daysChanged) return;

		handleAutoApprovalChanged();
	}, [autoApprovalToggleValue, autoApprovalDaysNumber, isLoading]);

	const handleAutoApprovalChanged = async () => {
		onSubmit({
			actionType: 'updateAutoApproval',
			formValue: {
				...offerRequisitionData,
				auto_approve: !!autoApprovalToggleValue,
				number_of_days: autoApprovalDaysNumber
			},
			withSuccessToast: false
		});
	};

	return {schema};
};
