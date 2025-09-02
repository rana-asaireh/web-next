import {
	IDictionaries,
	IDictionary,
	IUseDictionary
} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {FieldValues} from 'react-hook-form';
import DictionaryTableActions from '@settings/_lib/components/dictionary/dictionary-table/dictionary-table-actions';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import {ReactNode, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	getCategoriesTranslation,
	getMessagesTranslationFromFilesBasedOnLocale
} from '@/i18n/utils/i18n';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {IKbTableBodyRow} from '@bloovo/web-core/ui';
import {
	getWrappedBidiText,
	kbFetch,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {LANGUAGES} from '@bloovo/web-core/constants';
// import {IDictionaryTranslation} from '@settings/_lib/components/dictionary/models/dictionary.interface';
import {Text} from '@mantine/core';

const useDictionary = (): IUseDictionary => {
	const t = useTranslations('settings_dictionary');
	const [isLoadingFormDictionary, setLoadingFormDictionary] =
		useState<boolean>(false);
	const [isLoadingSyncDictionary, setLoadingSyncDictionary] =
		useState<boolean>(false);
	const {error, setErrors, resetErrors} = useError();
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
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
			keysToRevalidate: [dictionaryTranslationApi],
			revalidate: true
		});
	};
	const getDictionaryTableBodyData = ({
		data
	}: {
		data: IDictionary[];
	}): IKbTableBodyRow =>
		data.length
			? data.map((item) => {
				// const translations: IDictionaryTranslation = {
				// 	AR: {value: ''},
				// 	EN: {value: ''}
				// };
				// console.log('item',item)
				// item.translations.forEach((translation) => {
				// 	translations[translation.lang.abbreviation] = {
				// 		value: translation.value,
				// 		_id: translation._id
				// 	};
				// });

				// item.translations = translations;

				return getDictionaryTableRowData({item});
			})
			: [];

	const getDictionaryTableRowData = ({item}: {item: IDictionary}) => {
		const translatedCategory = t(item.category);

		const TruncatedText = ({children}: {children: ReactNode}) => (
			<Text truncate maw={100}>
				{children}
			</Text>
		);

		return [
			{
				key: 'category',
				value: (
					<TruncatedText>
						{translatedCategory === item.category
							? item.category
							: translatedCategory}
					</TruncatedText>
				)
			},
			{
				key: 'key',
				value: <TruncatedText>{item.key}</TruncatedText>
			},
			{
				key: 'arabic',
				value: (
					<TruncatedText>
						{getWrappedBidiText({
							value: item.translations?.AR?.value || '-'
						})}
					</TruncatedText>
				)
			},
			{
				key: 'english',
				value: (
					<TruncatedText>
						{getWrappedBidiText({
							value: item.translations?.EN?.value || '-'
						})}
					</TruncatedText>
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
