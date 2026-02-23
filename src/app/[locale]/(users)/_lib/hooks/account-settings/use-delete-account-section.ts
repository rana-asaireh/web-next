'use client';

import {useDisclosure} from '@mantine/hooks';
import {useChangePrivacySettings} from '@users/_lib/hooks/account-settings/use-change-privacy-settings';
import {UseFormReturn} from 'react-hook-form';
import {IWithdrawConsentFormValues} from '@users/_lib/models/account-settings.interface';

export const useDeleteAccountSection = (): {
	methods: UseFormReturn<IWithdrawConsentFormValues>;
	deleteAccountModalOpened: boolean;
	openDeleteAccountModal: () => void;
	closeDeleteAccountModal: () => void;
	handleDeleteAccountSubmit: (password: string) => Promise<void>;
} => {
	const [deleteAccountModalOpened, {open: openDeleteAccountModal, close: closeDeleteAccountModal}] =
		useDisclosure(false);

	const {deleteAccount, error, methods} = useChangePrivacySettings({});

	const handleDeleteAccountSubmit = async (password: string) => {
		await deleteAccount(password);
		!error && closeDeleteAccountModal();
	};

	return {
		methods,
		deleteAccountModalOpened,
		openDeleteAccountModal,
		closeDeleteAccountModal,
		handleDeleteAccountSubmit
	};
};
