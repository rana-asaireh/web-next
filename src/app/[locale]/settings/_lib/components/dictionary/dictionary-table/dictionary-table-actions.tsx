import {useDisclosure} from '@mantine/hooks';
import EditTranslationDictionaryItemForm from '@settings/_lib/components/dictionary/dictionary-form/edit-translation-dictionary-form';
import {useTranslations} from 'next-intl';
import {IDictionary} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {Flex, Text} from '@mantine/core';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton, MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {DICTIONARY_PERMISSIONS} from '@settings/_lib/permissions/dictionary.permissions';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

const DictionaryTableActions = ({
	translationItem
}: {
	translationItem: IDictionary;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const tCore = useTranslations('core');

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
			<Flex wrap="nowrap" gap="sm" justify="flex-end">
				<KbProtected
					{...DICTIONARY_PERMISSIONS.isViewDictionaryUpdatePage()}
				>
					<KbCardActionButton
						color={LAYOUT_COLORS.HEADING}
						icon={IconPencilMinus}
						onClick={openEditDictionaryModal}
						wrapperSize="35px"
					/>
				</KbProtected>
				<KbProtected
					{...DICTIONARY_PERMISSIONS.isViewDictionaryDeletePage()}
				>
					<KbCardActionButton
						color={LAYOUT_COLORS.DANGER_4}
						icon={IconTrash}
						onClick={openDeleteDictionaryModal}
						wrapperSize="35px"
					/>
				</KbProtected>
			</Flex>
			{isEditDictionaryModalOpen && (
				<EditTranslationDictionaryItemForm
					openedEditedDictionary={isEditDictionaryModalOpen}
					closeEditDictionaryModal={closeEditDictionaryModal}
					translationItem={translationItem}
				/>
			)}
			{/* {isDeletedDictionaryModalOpen && ( */}
			<KbModal
				opened={isDeletedDictionaryModalOpen}
				setOpened={(opened) => !opened && closeDeleteDictionaryModal()}
				onCloseModal={closeDeleteDictionaryModal}
				onSubmitClick={deleteTranslationItem}
				isModalFooterDisabled={isLoadingFormDictionary}
				allowedUserTypes={[]}
				modalSchema={{
					title: tCore('delete'),
					type: MODAL_TYPE.DANGER as TypeModal,
					closeLabel: tCore('close'),
					size: 'md',
					closeIcon: true
				}}
			>
				<Text size="sm">{t('delete_dictionary_content')}</Text>
			</KbModal>
			{/* )} */}
		</>
	);
};

export default DictionaryTableActions;
