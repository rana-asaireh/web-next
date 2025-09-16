'use client';

import DictionaryHeader from '@settings/_lib/components/dictionary/dictionary-header/dictionary-header';
import AddTranslationDictionaryItemForm from '@settings/_lib/components/dictionary/dictionary-form/add-translation-dictionary-form';
import DictionaryTable from '@settings/_lib/components/dictionary/dictionary-table/dictionary-table';
import {useDisclosure} from '@mantine/hooks';
// import {use} from 'react';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
// import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import KbPrimaryListLayout from '@app/[locale]/(theme)/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {getDictionaryFilterFormSchema} from '@settings/_lib/utils/dictionary-schema';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';

const DictionaryPage = () // 	{
// 	searchParams
// }: {
// 	searchParams: Promise<Record<string, string | string[]>>;
// }
: React.ReactNode => {
	const [
		isAddDictionaryModalOpen,
		{open: openAddDictionaryModal, close: closeAddDictionaryModal}
	] = useDisclosure(false);
	const t = useTranslations('settings_dictionary');
	// const searchParamsData = use(searchParams);
	// const queryString = convertSearchParamsToQueryString({
	// 	searchParams: searchParamsData
	// });
	const {loadingDictionary, dictionaryData, errorDictionary} =
		useDictionary();

	return (
		<>
			<KbPrimaryListLayout
				headerSecondaryChildren={
					<DictionaryHeader
						onClickAddButton={openAddDictionaryModal}
					/>
				}
				isLoading={loadingDictionary}
				page={dictionaryData?.page}
				pages={dictionaryData?.totalPages}
				error={errorDictionary}
				totalDocs={dictionaryData?.totalDocs}
				filterSchemaProps={{
					filterSchema: getDictionaryFilterFormSchema({t}),
					apiLink: DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES
				}}
			>
				<DictionaryTable isLoading={loadingDictionary} />
			</KbPrimaryListLayout>
			{isAddDictionaryModalOpen && (
				<AddTranslationDictionaryItemForm
					openedAddedDictionary={isAddDictionaryModalOpen}
					closeAddDictionaryModal={closeAddDictionaryModal}
				/>
			)}
		</>
	);
};
export default DictionaryPage;
