import {
	IDictionaries,
	IDictionary,
	IUseDictionary
} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {FieldValues} from 'react-hook-form';
import DictionaryTableActions from '@settings/_lib/components/dictionary/dictionary-table/dictionary-table-actions';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	getCategoriesTranslation,
	getMessagesTranslationFromFilesBasedOnLocale
} from '@/i18n/utils/i18n';
import {useLocale, useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {IKbTableBodyRow, ITranslatedEntity} from '@bloovo/web-core/ui';
import {
	getDataTranslation,
	getWrappedBidiText,
	kbFetch,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {LANGUAGES} from '@bloovo/web-core/constants';
import {KbTruncatedText} from '@bloovo/web-core/ui';

const useDictionary = (): IUseDictionary => {
	const t = useTranslations('settings_dictionary');
	const locale = useLocale().toLocaleUpperCase();
	const [isLoadingFormDictionary, setLoadingFormDictionary] =
		useState<boolean>(false);
	const [isLoadingSyncDictionary, setLoadingSyncDictionary] =
		useState<boolean>(false);
	const {error, setErrors, resetErrors} = useError();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const dictionaryTranslationApi = `${DICTIONARY_LINKS.GET_DICTIONARY_TRANSLATIONS}?${queryString}`;

	const {data: dictionaryData, isLoading: loadingDictionary} =
		useKbFetch<IDictionaries>({url: dictionaryTranslationApi});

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
			await kbFetch(DICTIONARY_LINKS.CREATE_DICTIONARY_TRANSLATIONS, {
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
			await kbFetch(DICTIONARY_LINKS.EDIT_DICTIONARY_TRANSLATIONS(id), {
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
			await kbFetch(DICTIONARY_LINKS.DELETE_DICTIONARY_TRANSLATIONS(id), {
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
			keysToRevalidate: [DICTIONARY_LINKS.GET_DICTIONARY_TRANSLATIONS]
		});
	};
	const getDictionaryTableBodyData = ({
		data
	}: {
		data: IDictionary[];
	}): IKbTableBodyRow =>
		data.length
			? data.map((item) => {
				return getDictionaryTableRowData({item});
			})
			: [];

	const getDictionaryTableRowData = ({item}: {item: IDictionary}) => {
		const category = getDataTranslation({
			field: item.category as unknown as ITranslatedEntity,
			locale,
			defaultValue: item.category?.key
		});

		const arabicTranslation = getWrappedBidiText({
			value: item.translations?.AR?.value || '-'
		});

		const englishTranslation = getWrappedBidiText({
			value: item.translations?.EN?.value || '-'
		});

		return [
			{
				key: 'category',
				value: (
					<KbTruncatedText
						textSchema={{maw: 240}}
						tooltipText={category}
					>
						{category}
					</KbTruncatedText>
				)
			},
			{
				key: 'key',
				value: (
					<KbTruncatedText
						textSchema={{maw: 240}}
						tooltipText={item.key}
					>
						{item.key}
					</KbTruncatedText>
				)
			},
			{
				key: 'arabic',
				value: (
					<KbTruncatedText
						textSchema={{maw: 240}}
						tooltipText={arabicTranslation}
					>
						{arabicTranslation}
					</KbTruncatedText>
				)
			},
			{
				key: 'english',
				value: (
					<KbTruncatedText
						textSchema={{maw: 240}}
						tooltipText={englishTranslation}
					>
						{englishTranslation}
					</KbTruncatedText>
				)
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

			await kbFetch(DICTIONARY_LINKS.SYNC_TRANSLATION, {
				method: 'PUT',
				payload: {...body}
			});
			showSuccessToast({
				message: t('synced_successfully_message')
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
