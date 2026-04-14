import React from 'react';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {IconCopy} from '@tabler/icons-react';
import {KbCardActionButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useBenefitsAndDeductionsListItemCopyAction} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-list-item-copy-action';
import {IBenefitItem} from '@settings/_lib/models/benefits-and-deductions.interface';

export const BenefitsAndDeductionsListItemCopyAction = ({
	benefitItem
}: {
	benefitItem: IBenefitItem;
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const {isOpenCopyModal, isLoadingCopy, form, inputSchema, openCopyModal, closeCopyModal, onSubmit} =
		useBenefitsAndDeductionsListItemCopyAction({benefitItem});
	const {handleSubmit} = form;

	return (
		<>
			<KbCardActionButton color={LAYOUT_COLORS.BLACK} icon={IconCopy} onClick={openCopyModal} />
			<KbModal
				modalSchema={{
					closeLabel: t('close'),
					submitLabel: t('submit'),
					title: t('copy_benefit')
				}}
				opened={isOpenCopyModal}
				onCloseModal={closeCopyModal}
				onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
				isModalFooterDisabled={isLoadingCopy}
			>
				<FormProvider {...form}>
					<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
						<KbInputsRenderer inputSchema={inputSchema} />
					</form>
				</FormProvider>
			</KbModal>
		</>
	);
};
