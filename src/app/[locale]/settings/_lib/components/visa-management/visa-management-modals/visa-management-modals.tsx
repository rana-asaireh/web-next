import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import VisaDetailsModal from './visa-details-modal';
import {IVisaManagementModalsProps} from '@settings/_lib/models/visa-management.interface';

const VisaManagementModals = ({
	showDeleteModal,
	showRestoreModal,
	showViewDetailsModal,
	selectedVisa,
	closeDeleteModal,
	closeRestoreModal,
	closeViewDetailsModal,
	openDeleteModal,
	openRestoreModal,
	openViewDetailsModal,
	deleteVisa,
	loading
}: IVisaManagementModalsProps): React.ReactNode => {
	const t = useTranslations('settings_visa_management');

	if (!selectedVisa) return null;

	return (
		<>
			<KbModal
				opened={showDeleteModal}
				setOpened={() => openDeleteModal(selectedVisa)}
				modalSchema={{
					title: t('delete_visa_confirmation_title'),
					closeLabel: t('close'),
					type: MODAL_TYPE.DANGER as TypeModal,
					closeIcon: true
				}}
				onSubmitClick={() =>
					deleteVisa({
						visaId: selectedVisa._id,
						restore: false,
						t: t
					})
				}
				onCloseModal={closeDeleteModal}
				isModalFooterDisabled={loading}
				allowedUserTypes={[]}
			>
				<Text size="sm">{t('delete_visa_confirmation')}</Text>
			</KbModal>

			<KbModal
				opened={showRestoreModal}
				setOpened={() => openRestoreModal(selectedVisa)}
				modalSchema={{
					title: t('restore_visa_confirmation_title'),
					closeLabel: t('close'),
					type: MODAL_TYPE.DANGER as TypeModal,
					closeIcon: true
				}}
				onSubmitClick={() =>
					deleteVisa({
						visaId: selectedVisa._id,
						restore: true,
						t: t
					})
				}
				onCloseModal={closeRestoreModal}
				isModalFooterDisabled={loading}
				allowedUserTypes={[]}
			>
				<Text size="sm">{t('restore_visa_confirmation')}</Text>
			</KbModal>

			<VisaDetailsModal
				opened={showViewDetailsModal}
				onClose={closeViewDetailsModal}
				visaItem={selectedVisa}
				setOpened={() => openViewDetailsModal(selectedVisa)}
			/>
		</>
	);
};

export default VisaManagementModals;
