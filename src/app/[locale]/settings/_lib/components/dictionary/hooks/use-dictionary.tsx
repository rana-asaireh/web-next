import {IJbTableBodyRow} from '@/core/ui/components/jb-table/models/jb-table.interface';
import {
	IDictionaries,
	IDictionary,
	IUseDictionary
} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {FieldValues} from 'react-hook-form';
import {useLocale} from 'next-intl';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import DictionaryTableActions from '@settings/_lib/components/dictionary/dictionary-table/dictionary-table-actions';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import useError from '@/core/hooks/use-error';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {Errors} from '@/core/models/error.class';
import {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {revalidateByBaseApiKeys} from '@/core/utils/swr';
import {
	getCategoriesTranslation,
	getMessagesTranslationFromFilesBasedOnLocale
} from '@/core/utils/i18n';
import {LANGUAGES} from '@/core/constants/general';
import {showSuccessToast} from '@/core/utils/notifications';
import {useTranslations} from 'next-intl';
import {getNameTranslation, getWrappedBidiText} from '@/core/utils/general';

const useDictionary = (): IUseDictionary => {
	const t = useTranslations('settings_dictionary');
	const locale = useLocale().toUpperCase() as LanguagesAbbreviations;
	const [isLoadingFormDictionary, setLoadingFormDictionary] =
		useState<boolean>(false);
	const [isLoadingSyncDictionary, setLoadingSyncDictionary] =
		useState<boolean>(false);
	const {error, setErrors, resetErrors} = useError();
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const dictionaryTranslationApi = `${DICTIONARY_LINKS.GET_DICTIONARY_TRANSLATIONS}?${queryString}`;

	const {data: dictionaryData, isLoading: loadingDictionary} =
		useJbFetch<IDictionaries>({url: dictionaryTranslationApi});

	const addTranslationDictionaryItem = async ({
		fieldData,
		closeAddDictionaryModal
	}: {
		fieldData: FieldValues;
		closeAddDictionaryModal: () => void;
	}): Promise<void> => {
		resetErrors();
		setLoadingFormDictionary(true);
		try {
			await jbFetch(DICTIONARY_LINKS.CREATE_DICTIONARY_TRANSLATIONS, {
				method: 'POST',
				payload: {...fieldData}
			});
			await revalidateTranslationData();
			showSuccessToast({
				title: t('added_successfully'),
				message: t('added_successfully_message')
			});
			closeAddDictionaryModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoadingFormDictionary(false);
		}
	};

	const editTranslationDictionaryItem = async ({
		fieldData,
		id,
		closeEditDictionaryModal
	}: {
		fieldData: FieldValues;
		id: string;
		closeEditDictionaryModal: () => void;
	}): Promise<void> => {
		resetErrors();
		setLoadingFormDictionary(true);
		try {
			await jbFetch(DICTIONARY_LINKS.EDIT_DICTIONARY_TRANSLATIONS(id), {
				method: 'PUT',
				payload: {...fieldData}
			});
			await revalidateTranslationData();
			showSuccessToast({
				title: t('updated_successfully'),
				message: t('updated_successfully_message')
			});
			closeEditDictionaryModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoadingFormDictionary(false);
		}
	};

	const deleteTranslationDictionaryItem = async ({
		id,
		closeDeleteDictionaryModal
	}: {
		id: string;
		closeDeleteDictionaryModal: () => void;
	}) => {
		resetErrors();
		setLoadingFormDictionary(true);
		try {
			await jbFetch(DICTIONARY_LINKS.DELETE_DICTIONARY_TRANSLATIONS(id), {
				method: 'DELETE'
			});
			await revalidateTranslationData();
			showSuccessToast({
				title: t('deleted_successfully'),
				message: t('deleted_successfully_message')
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			closeDeleteDictionaryModal();
			setLoadingFormDictionary(false);
		}
	};

	const revalidateTranslationData = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [dictionaryTranslationApi],
			revalidate: true
		});
	};
	const getDictionaryTableBodyData = ({
		data
	}: {
		data: IDictionary[];
	}): IJbTableBodyRow =>
		data.length
			? data.map((item) => getDictionaryTableRowData({item}))
			: [];

	const getDictionaryTableRowData = ({item}: {item: IDictionary}) => {
		const {category, key, translations} = item;

		return [
			{
				key: 'category',
				value: getNameTranslation({
					field: category,
					locale
				})
			},
			{key: 'key', value: key},
			{
				key: 'arabic',
				value: getWrappedBidiText({
					value: translations?.AR?.value || '-'
				})
			},
			{
				key: 'english',
				value: getWrappedBidiText({
					value: translations?.EN?.value || '-'
				})
			},
			{
				key: 'action',
				value: <DictionaryTableActions translationItem={item} />
			}
		];
	};

	const syncTranslation = async (): Promise<void> => {
		try {
			setLoadingSyncDictionary(true);
			const categories = await getCategoriesTranslation();
			const arTranslation =
				await getMessagesTranslationFromFilesBasedOnLocale({
					locale: LANGUAGES.ar.abbreviation
				});
			const enTranslation =
				await getMessagesTranslationFromFilesBasedOnLocale({
					locale: LANGUAGES.en.abbreviation
				});

			const body = {
				categories,
				translations: {
					EN: enTranslation,
					AR: arTranslation
				}
			};

			await jbFetch(DICTIONARY_LINKS.SYNC_TRANSLATION, {
				method: 'PUT',
				payload: {...body}
			});
			await revalidateTranslationData();
		} finally {
			setLoadingSyncDictionary(false);
		}
	};

	return {
		isLoadingFormDictionary,
		loadingDictionary,
		dictionaryData,
		errorDictionary: error,
		isLoadingSyncDictionary,
		addTranslationDictionaryItem,
		editTranslationDictionaryItem,
		deleteTranslationDictionaryItem,
		getDictionaryTableBodyData,
		syncTranslation
	};
};

export default useDictionary;
