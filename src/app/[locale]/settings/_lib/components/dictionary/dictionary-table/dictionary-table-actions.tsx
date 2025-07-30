import {useDisclosure} from '@mantine/hooks';
import EditTranslationDictionaryItemForm from '@settings/_lib/components/dictionary/dictionary-form/edit-translation-dictionary-form';
import {useTranslations} from 'next-intl';
import {IDictionary} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {Flex, Text} from '@mantine/core';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton, KbModal} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';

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
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconPencilMinus}
					onClick={openEditDictionaryModal}
				/>
				<KbCardActionButton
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
				<KbModal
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
					allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				>
					<Text>{t('delete_dictionary_content')}</Text>
				</KbModal>
			)}
		</>
	);
};

export default DictionaryTableActions;
