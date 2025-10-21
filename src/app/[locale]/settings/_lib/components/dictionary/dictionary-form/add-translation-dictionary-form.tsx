import DictionaryTranslationForm from '@settings/_lib/components/dictionary/dictionary-form/dictionary-translation-form';
import {FieldValues, FormProvider} from 'react-hook-form';
import {getDictionaryFormSchema} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const AddTranslationDictionaryItemForm = ({
	openedAddedDictionary,
	closeAddDictionaryModal
}: {
	openedAddedDictionary: boolean;
	closeAddDictionaryModal: () => void;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const tCore = useTranslations('core');
	const dictionarySchemaForm = getDictionaryFormSchema({t, tCore});
	const {
		isLoadingFormDictionary,
		errorDictionary,
		addTranslationDictionaryItem
	} = useDictionary();

	const methods = useZodForm({
		inputSchema: dictionarySchemaForm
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
