import VisaDetailsModal from './visa-details-modal';
import {IVisaManagementModalsProps} from '@settings/_lib/models/visa-management.interface';

const VisaManagementModals = ({
	showViewDetailsModal,
	selectedVisa,
	closeViewDetailsModal,
	openViewDetailsModal
}: IVisaManagementModalsProps): React.ReactNode => {
	if (!selectedVisa) return null;

	return (
		<>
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
