import {useState} from 'react';

const useBaseOfferSalaryModal = ({
	isOfferVariableReplaced
}: {
	isOfferVariableReplaced: boolean;
}): {
	isModalOpen: boolean;
	handleBaseSalaryChange: () => void;
	handleModalClose: () => void;
} => {
	const [isModalOpen, setModalOpen] = useState(false);

	const handleBaseSalaryChange = (): void => {
		if (isOfferVariableReplaced) {
			setModalOpen(true);
		}
	};

	const handleModalClose = (): void => {
		setModalOpen(false);
	};

	return {
		isModalOpen,
		handleBaseSalaryChange,
		handleModalClose
	};
};

export default useBaseOfferSalaryModal;
