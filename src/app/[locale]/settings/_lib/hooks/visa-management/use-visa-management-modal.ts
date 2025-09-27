'use client';

import {useState} from 'react';
import {
	IVisaManagementItemGetModel,
	IVisaManagementModalContextType
} from '@settings/_lib/models/visa-management.interface';

export const useVisaManagementModal = (): IVisaManagementModalContextType => {
	const [showDeleteModal, setShowDeleteModal] = useState(false);
	const [showRestoreModal, setShowRestoreModal] = useState(false);
	const [showViewDetailsModal, setShowViewDetailsModal] = useState(false);
	const [selectedVisa, setSelectedVisa] =
		useState<IVisaManagementItemGetModel | null>(null);

	const openDeleteModal = (visa: IVisaManagementItemGetModel): void => {
		setSelectedVisa(visa);
		setShowDeleteModal(true);
	};

	const openRestoreModal = (visa: IVisaManagementItemGetModel): void => {
		setSelectedVisa(visa);
		setShowRestoreModal(true);
	};

	const openViewDetailsModal = (visa: IVisaManagementItemGetModel): void => {
		setSelectedVisa(visa);
		setShowViewDetailsModal(true);
	};

	const closeDeleteModal = (): void => {
		setShowDeleteModal(false);
		setSelectedVisa(null);
	};

	const closeRestoreModal = (): void => {
		setShowRestoreModal(false);
		setSelectedVisa(null);
	};

	const closeViewDetailsModal = (): void => {
		setShowViewDetailsModal(false);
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
