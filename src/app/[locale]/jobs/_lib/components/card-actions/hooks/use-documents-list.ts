import {useDisclosure} from '@mantine/hooks';

const useDocumentsList = (): {
	opened: boolean;
	closeDocumentsModal: () => void;
	openDocumentsModal: () => void;
} => {
	const [opened, {open: openDocumentsModal, close: closeDocumentsModal}] =
		useDisclosure(false);

	return {
		opened,
		closeDocumentsModal,
		openDocumentsModal
	};
};

export default useDocumentsList;
