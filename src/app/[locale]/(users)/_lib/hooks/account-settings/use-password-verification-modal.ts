'use client';

import {useDisclosure} from '@mantine/hooks';
import {IUsePasswordVerificationModalReturn} from '@users/_lib/models/account-settings.interface';

export const usePasswordVerificationModal = (): IUsePasswordVerificationModalReturn => {
	const [opened, {open, close}] = useDisclosure(false);

	return {
		opened,
		open,
		close
	};
};
