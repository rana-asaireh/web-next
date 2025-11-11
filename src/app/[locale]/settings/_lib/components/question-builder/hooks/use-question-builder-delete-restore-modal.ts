import {useDisclosure} from '@mantine/hooks';
import {
	IUseQuestionBuilderDeleteRestoreModalProps,
	IUseQuestionBuilderDeleteRestoreModalReturn
} from '@settings/_lib/models/question-builder/question-builder.interface';

/**
 * Custom hook to manage question builder delete/restore modal state and actions
 */
export const useQuestionBuilderDeleteRestoreModal = ({
	onConfirm
}: IUseQuestionBuilderDeleteRestoreModalProps): IUseQuestionBuilderDeleteRestoreModalReturn => {
	const [opened, {open, close}] = useDisclosure(false);

	const handleConfirm = ({
		id,
		restore,
		questionBuilderName
	}: {
		id: string;
		restore: boolean;
		questionBuilderName: string;
	}) => {
		onConfirm({id, restore, questionBuilderName});
		close();
	};

	return {
		isOpen: opened,
		openModal: open,
		closeModal: close,
		handleConfirm
	};
};
