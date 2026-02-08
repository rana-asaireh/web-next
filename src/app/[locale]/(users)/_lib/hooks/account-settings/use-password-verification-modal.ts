'use client';

import {useDisclosure} from '@mantine/hooks';

export const usePasswordVerificationModal = (): {
	opened: boolean;
	open: () => void;
	close: () => void;
} => {
	const [opened, {open, close}] = useDisclosure(false);

	return {
		opened,
		open,
		close
	};
};
