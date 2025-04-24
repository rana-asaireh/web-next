import {useDisclosure} from '@mantine/hooks';
import EditTranslationDictionaryItemForm from '@settings/_lib/components/dictionary/dictionary-form/edit-translation-dictionary-form';
import {useTranslations} from 'next-intl';
import {IDictionary} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import JbCardActionButton from '@/core/ui/components/jb-card-action-button/jb-card-action-button';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {Flex, Text} from '@mantine/core';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';

const DictionaryTableActions = ({
	translationItem
}: {
	translationItem: IDictionary;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const [
		isEditDictionaryModalOpen,
		{open: openEditDictionaryModal, close: closeEditDictionaryModal}
	] = useDisclosure(false);
	const [
		isDeletedDictionaryModalOpen,
		{open: openDeleteDictionaryModal, close: closeDeleteDictionaryModal}
	] = useDisclosure(false);

	const {isLoadingFormDictionary, deleteTranslationDictionaryItem} =
		useDictionary();

	const deleteTranslationItem = async () => {
		await deleteTranslationDictionaryItem({
			id: translationItem?._id,
			closeDeleteDictionaryModal
		});
	};

	return (
		<>
			<Flex wrap="nowrap" gap="sm">
				<JbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconPencilMinus}
					onClick={openEditDictionaryModal}
				/>
				<JbCardActionButton
					color={LAYOUT_COLORS.DANGER_4}
					icon={IconTrash}
					onClick={openDeleteDictionaryModal}
				/>
			</Flex>
			{isEditDictionaryModalOpen && (
				<EditTranslationDictionaryItemForm
					openedEditedDictionary={isEditDictionaryModalOpen}
					closeEditDictionaryModal={closeEditDictionaryModal}
					translationItem={translationItem}
				/>
			)}
			{isDeletedDictionaryModalOpen && (
				<JbModal
					modalSchema={{
						size: 'sm',
						growSubmitButtons: true,
						title: t('delete_dictionary'),
						type: 'danger'
					}}
					isModalFooterDisabled={isLoadingFormDictionary}
					opened={isDeletedDictionaryModalOpen}
					setOpened={closeDeleteDictionaryModal}
					onSubmitClick={deleteTranslationItem}
				>
					<Text>{t('delete_dictionary_content')}</Text>
				</JbModal>
			)}
		</>
	);
};

export default DictionaryTableActions;
