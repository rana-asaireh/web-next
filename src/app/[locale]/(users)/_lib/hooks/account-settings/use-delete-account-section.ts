'use client';

import {useDisclosure} from '@mantine/hooks';
import {UseFormReturn} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useChangePrivacySettings} from '@users/_lib/hooks/account-settings/use-change-privacy-settings';

interface IDeleteAccountFormValues {
	placeholder: string;
}

export const useDeleteAccountSection = (): {
	methods: UseFormReturn<IDeleteAccountFormValues>;
	deleteAccountModalOpened: boolean;
	openDeleteAccountModal: () => void;
	closeDeleteAccountModal: () => void;
	handleDeleteAccountSubmit: (password: string) => Promise<void>;
} => {
	const [deleteAccountModalOpened, {open: openDeleteAccountModal, close: closeDeleteAccountModal}] =
		useDisclosure(false);

	const methods = useZodForm<IDeleteAccountFormValues>({
		inputSchema: []
	});

	const {deleteAccount} = useChangePrivacySettings({methods});

	const handleDeleteAccountSubmit = async (password: string) => {
		await deleteAccount(password);
	};

	return {
		methods,
		deleteAccountModalOpened,
		openDeleteAccountModal,
		closeDeleteAccountModal,
		handleDeleteAccountSubmit
	};
};
