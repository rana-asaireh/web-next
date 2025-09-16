import {useDisclosure} from '@mantine/hooks';
import EditTranslationDictionaryItemForm from '@settings/_lib/components/dictionary/dictionary-form/edit-translation-dictionary-form';
import {useTranslations} from 'next-intl';
import {IDictionary} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {Flex} from '@mantine/core';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton, KbProtected} from '@bloovo/web-core/ui';
import {DICTIONARY_PERMISSIONS} from '../../../permissions/dictionary.permissions';
import useLoggedInUserPermissions from '@/app/[locale]/(users)/_lib/hooks/use-logged-in-user-permissions';
import KbConfirmationModal from '@/app/[locale]/(core-adapter)/_lib/components/kb-confirmation-modal/kb-confirmation-modal';

const DictionaryTableActions = ({
	translationItem
}: {
	translationItem: IDictionary;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const tCore = useTranslations('core');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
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
					requiredPermissions={DICTIONARY_PERMISSIONS.DICTIONARY_UPDATE()}
					hasPermission={hasPermission}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				>
					<KbCardActionButton
						color={LAYOUT_COLORS.HEADING}
						icon={IconPencilMinus}
						onClick={openEditDictionaryModal}
					/>
				</KbProtected>
				<KbProtected
					requiredPermissions={DICTIONARY_PERMISSIONS.DICTIONARY_DELETE()}
					hasPermission={hasPermission}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				>
					<KbCardActionButton
						color={LAYOUT_COLORS.DANGER_4}
						icon={IconTrash}
						onClick={openDeleteDictionaryModal}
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
			{isDeletedDictionaryModalOpen && (
				<KbConfirmationModal
					opened={isDeletedDictionaryModalOpen}
					onClose={closeDeleteDictionaryModal}
					onConfirm={deleteTranslationItem}
					title={tCore('delete')}
					message={t('delete_dictionary_content')}
					modalType="danger"
					isLoading={isLoadingFormDictionary}
					closeLabel={tCore('close')}
				/>
			)}
		</>
	);
};

export default DictionaryTableActions;
