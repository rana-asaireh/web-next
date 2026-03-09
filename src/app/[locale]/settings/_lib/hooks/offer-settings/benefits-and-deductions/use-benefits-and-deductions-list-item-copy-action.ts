'use client';

import {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getBenefitsCopyInputSchema} from '@settings/_lib/utils/benefits-and-deductions.schema';
import {IBenefitItem, IBenefitsCopyFormValues} from '@settings/_lib/models/benefits-and-deductions.interface';
import {InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';
import {useBenefitsAndDeductionsActions} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-actions';

export const useBenefitsAndDeductionsListItemCopyAction = ({
	benefitItem
}: {
	benefitItem: IBenefitItem;
}): {
	isOpenCopyModal: boolean;
	isLoadingCopy: boolean;
	form: UseFormReturn<IBenefitsCopyFormValues>;
	inputSchema: InputSchema;
	openCopyModal: () => void;
	closeCopyModal: () => void;
	onSubmit: (values: IBenefitsCopyFormValues) => Promise<void>;
} => {
	const t = useTranslations('benefits_and_deductions');
	const [isOpenCopyModal, {open: openCopyModal, close: closeCopyModal}] = useDisclosure(false);
	const {onSubmit: submitAction} = useBenefitsAndDeductionsActions();
	const inputSchema = getBenefitsCopyInputSchema({t});
	const form = useZodForm<IBenefitsCopyFormValues>({inputSchema: [inputSchema]});
	const {reset} = form;

	useEffect(() => {
		if (!isOpenCopyModal) return;
		reset({name: ''});
	}, [isOpenCopyModal, reset]);

	const onSubmit = async (values: IBenefitsCopyFormValues): Promise<void> => {
		await submitAction({
			actionType: 'copy',
			payload: {
				benefit_id: benefitItem._id,
				name: values.name
			},
			onSuccess: async () => {
				closeCopyModal();
			}
		});
	};

	return {
		isOpenCopyModal,
		isLoadingCopy: form.formState.isSubmitting,
		form,
		inputSchema,
		openCopyModal,
		closeCopyModal,
		onSubmit
	};
};
