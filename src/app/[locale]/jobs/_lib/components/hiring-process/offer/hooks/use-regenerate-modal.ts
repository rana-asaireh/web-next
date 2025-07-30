import {useState, useCallback} from 'react';
import {IOffer} from '@jobs/_lib/models/hiring-process/offer.interface';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';

const useRegenerateModal = ({
	regenerateOfferCallback,
	resetFileInput,
	exitRegeneratingMode
}: {
	regenerateOfferCallback: () => Promise<IOffer | null>;
	resetFileInput: () => void;
	exitRegeneratingMode: () => void;
}): {
	isModalOpen: boolean;
	handleModalOpen: () => void;
	handleModalClose: () => void;
	handleModalSubmit: () => Promise<void>;
} => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const {setErrors, resetErrors} = useError();

	const handleModalOpen = useCallback(() => {
		setIsModalOpen(true);
	}, []);

	const handleModalClose = useCallback(() => setIsModalOpen(false), []);

	const handleModalSubmit = useCallback(async () => {
		setIsModalOpen(false);
		resetErrors();

		try {
			const response = await regenerateOfferCallback();
			if (response) {
				exitRegeneratingMode();
				resetFileInput();
			}
		} catch (error) {
			setErrors(error as Errors);
		}
	}, [regenerateOfferCallback, exitRegeneratingMode, resetFileInput]);

	return {
		isModalOpen,
		handleModalOpen,
		handleModalClose,
		handleModalSubmit
	};
};

export default useRegenerateModal;
