'use client';

import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {IUseMfaVerificationModalReturn} from '@users/_lib/models/account-settings.interface';

export const useMfaVerificationModal = (): IUseMfaVerificationModalReturn => {
	const [opened, {open, close}] = useDisclosure(false);
	const [qrCode, setQrCode] = useState<string | undefined>(undefined);
	const [isDisable, setIsDisable] = useState(false);

	const handleClose = (): void => {
		close();
		setQrCode(undefined);
		setIsDisable(false);
	};

	return {
		opened,
		open,
		close: handleClose,
		qrCode,
		setQrCode,
		isDisable,
		setIsDisable
	};
};
