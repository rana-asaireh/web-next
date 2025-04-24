import DictionaryTranslationForm from '@settings/_lib/components/dictionary/dictionary-form/dictionary-translation-form';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {getDictionaryFormSchema} from '@settings/_lib/utils/dictionary-schema';
import {handleFormErrors} from '@/core/error/error';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {useTranslations} from 'next-intl';

const AddTranslationDictionaryItemForm = ({
	openedAddedDictionary,
	closeAddDictionaryModal
}: {
	openedAddedDictionary: boolean;
	closeAddDictionaryModal: () => void;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const dictionarySchemaForm = getDictionaryFormSchema({t});
	const {
		isLoadingFormDictionary,
		errorDictionary,
		addTranslationDictionaryItem
	} = useDictionary();

	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: dictionarySchemaForm
			})
		)
	});

	const handleAddDictionary = async (fieldData: FieldValues) => {
		await addTranslationDictionaryItem({
			fieldData,
			closeAddDictionaryModal
		});
	};

	return (
		<FormProvider {...methods}>
			<DictionaryTranslationForm
				onSubmit={methods.handleSubmit(
					handleAddDictionary,
					handleFormErrors
				)}
				onClose={closeAddDictionaryModal}
				isOpenedModal={openedAddedDictionary}
				isLoadingDictionary={isLoadingFormDictionary}
				title={t('add_new_dictionary')}
				errorDictionary={errorDictionary}
			/>
		</FormProvider>
	);
};

export default AddTranslationDictionaryItemForm;
