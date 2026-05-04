import {SimpleGrid, Text} from '@mantine/core';
import {ReactNode} from 'react';
import {REQUISITION_SETTINGS_STRUCTURE_TYPE} from '@settings/_lib/constants/constants';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import OfferRequisitionCard from './offer-requisition-card';
import {useOfferRequisitionClick} from '@settings/_lib/hooks/offer-requisition/use-offer-requisition-click';
import {OfferRequisitionApprovers} from '@settings/_lib/models/offer-requisition.type';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {KbButton} from '@bloovo/web-core/ui';

const OfferRequisitionCards = ({
	type,
	methods
}: {
	type: OfferRequisitionApprovers;
	methods: UseFormReturn<FieldValues>;
}): ReactNode => {
	const t = useTranslations('offer_requisition');
	const {isApproverFirst, isInRangeOrgStructure, isAboveRangeOrgStructure} = useOfferRequisition();
	const {opened, offerRequisitionModalSchema, loading, close, handleCardClick, handleConfirm, handleCancel} =
		useOfferRequisitionClick({
			t,
			isInRangeOrgStructure,
			isAboveRangeOrgStructure,
			isApproverFirst,
			rangeType: type,
			methods
		});

	return (
		<>
			<SimpleGrid cols={{base: 1, sm: 2, md: 3}}>
				{REQUISITION_SETTINGS_STRUCTURE_TYPE.map((item) => (
					<OfferRequisitionCard
						key={item.requisitionType}
						item={item}
						type={type}
						onClick={() =>
							handleCardClick({
								type: item.requisitionType
							})
						}
					/>
				))}
			</SimpleGrid>

			<KbModal
				opened={opened}
				modalSchema={offerRequisitionModalSchema}
				isModalFooterDisabled={loading}
				additionalFooterChildren={
					<KbButton
						schema={{
							label: t('cancel'),
							variant: 'light',
							fullWidth: false
						}}
						onClick={close}
					/>
				}
				setOpened={close}
				onSubmitClick={handleConfirm}
				onCloseModal={handleCancel}
			>
				<Text>{t('offer_requisition_modal_content')}</Text>
			</KbModal>
		</>
	);
};

export default OfferRequisitionCards;
