'use client';

import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';

export const useMfaVerificationModal = (): {
	opened: boolean;
	open: () => void;
	close: () => void;
	qrCode: string | undefined;
	setQrCode: (qrCode: string | undefined) => void;
	isDisable: boolean;
	setIsDisable: (isDisable: boolean) => void;
} => {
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
