'use client';

import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {
	IVisaManagementItemGetModel,
	IVisaManagementModalContextType
} from '@settings/_lib/models/visa-management.interface';

export const useVisaManagementModal = (): IVisaManagementModalContextType => {
	const [showDeleteModal, {open: openDelete, close: closeDelete}] =
		useDisclosure(false);
	const [showRestoreModal, {open: openRestore, close: closeRestore}] =
		useDisclosure(false);
	const [
		showViewDetailsModal,
		{open: openViewDetails, close: closeViewDetails}
	] = useDisclosure(false);
	const [selectedVisa, setSelectedVisa] =
		useState<IVisaManagementItemGetModel | null>(null);

	const openDeleteModal = (visa: IVisaManagementItemGetModel): void => {
		setSelectedVisa(visa);
		openDelete();
	};

	const openRestoreModal = (visa: IVisaManagementItemGetModel): void => {
		setSelectedVisa(visa);
		openRestore();
	};

	const openViewDetailsModal = (visa: IVisaManagementItemGetModel): void => {
		setSelectedVisa(visa);
		openViewDetails();
	};

	const closeDeleteModal = (): void => {
		closeDelete();
		setSelectedVisa(null);
	};

	const closeRestoreModal = (): void => {
		closeRestore();
		setSelectedVisa(null);
	};

	const closeViewDetailsModal = (): void => {
		closeViewDetails();
		setSelectedVisa(null);
	};

	return {
		showDeleteModal,
		showRestoreModal,
		showViewDetailsModal,
		selectedVisa,
		openDeleteModal,
		openRestoreModal,
		openViewDetailsModal,
		closeDeleteModal,
		closeRestoreModal,
		closeViewDetailsModal
	};
};
