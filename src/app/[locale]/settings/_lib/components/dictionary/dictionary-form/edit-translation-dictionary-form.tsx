import DictionaryTranslationForm from '@settings/_lib/components/dictionary/dictionary-form/dictionary-translation-form';
import {getDictionaryFormSchema} from '@settings/_lib/utils/dictionary-schema';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {handleFormErrors} from '@/core/error/error';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {IDictionary} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {useTranslations} from 'next-intl';

const EditTranslationDictionaryItemForm = ({
	translationItem,
	openedEditedDictionary,
	closeEditDictionaryModal
}: {
	translationItem: IDictionary;
	openedEditedDictionary: boolean;
	closeEditDictionaryModal: () => void;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const dictionarySchemaForm = getDictionaryFormSchema({t});
	const {
		isLoadingFormDictionary,
		errorDictionary,
		editTranslationDictionaryItem
	} = useDictionary();
	const {category, key, translations, _id} = translationItem;
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: dictionarySchemaForm
			})
		),
		defaultValues: {
			category: category?._id,
			key,
			translations: {
				AR: {value: translations?.AR?.value},
				EN: {value: translations?.EN?.value}
			}
		}
	});

	const handleEditDictionary = async (fieldData: FieldValues) => {
		await editTranslationDictionaryItem({
			fieldData,
			id: _id,
			closeEditDictionaryModal
		});
	};

	return (
		<FormProvider {...methods}>
			<DictionaryTranslationForm
				onSubmit={methods.handleSubmit(
					handleEditDictionary,
					handleFormErrors
				)}
				onClose={closeEditDictionaryModal}
				isOpenedModal={openedEditedDictionary}
				isLoadingDictionary={isLoadingFormDictionary}
				isEditMode={true}
				title={t('edit_dictionary')}
				errorDictionary={errorDictionary}
			/>
		</FormProvider>
	);
};

export default EditTranslationDictionaryItemForm;
