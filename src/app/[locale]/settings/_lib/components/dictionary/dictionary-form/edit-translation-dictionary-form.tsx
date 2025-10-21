import DictionaryTranslationForm from '@settings/_lib/components/dictionary/dictionary-form/dictionary-translation-form';
import {getDictionaryFormSchema} from '@settings/_lib/utils/dictionary-schema';
import {FieldValues, FormProvider} from 'react-hook-form';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {IDictionary} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {useLocale, useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getDataTranslation} from '@bloovo/web-core/utils';
import {ITranslatedEntity} from '@bloovo/web-core/ui';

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
	const tCore = useTranslations('core');
	const dictionarySchemaForm = getDictionaryFormSchema({t, tCore});
	const {
		isLoadingFormDictionary,
		errorDictionary,
		editTranslationDictionaryItem
	} = useDictionary();
	const {category, key, translations, _id} = translationItem;
	const locale = useLocale().toLocaleUpperCase();
	const methods = useZodForm({
		inputSchema: dictionarySchemaForm,
		defaultValues: {
			category: getDataTranslation({
				field: category as unknown as ITranslatedEntity,
				locale: locale,
				defaultValue: category?.key
			}),
			key,
			translations: {
				AR: {value: translations?.AR?.value},
				EN: {value: translations?.EN?.value}
			}
		}
	});

	const handleEditDictionary = async (fieldData: FieldValues) => {
		await editTranslationDictionaryItem({
			fieldData: {...fieldData, category: category?._id},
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
