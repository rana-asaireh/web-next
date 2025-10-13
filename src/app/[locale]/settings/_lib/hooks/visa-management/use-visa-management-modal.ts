'use client';

import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {
	IVisaManagementItemGetModel,
	IVisaManagementModalContextType
} from '@settings/_lib/models/visa-management.interface';

export const useVisaManagementModal = (): IVisaManagementModalContextType => {
	const [
		showViewDetailsModal,
		{open: openViewDetails, close: closeViewDetails}
	] = useDisclosure(false);
	const [selectedVisa, setSelectedVisa] =
		useState<IVisaManagementItemGetModel | null>(null);

	const openViewDetailsModal = (visa: IVisaManagementItemGetModel): void => {
		setSelectedVisa(visa);
		openViewDetails();
	};

	const closeViewDetailsModal = (): void => {
		closeViewDetails();
		setSelectedVisa(null);
	};

	return {
		showViewDetailsModal,
		selectedVisa,
		openViewDetailsModal,
		closeViewDetailsModal
	};
};
