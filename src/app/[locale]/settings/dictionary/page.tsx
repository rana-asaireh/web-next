'use client';

import DictionaryHeader from '@settings/_lib/components/dictionary/dictionary-header/dictionary-header';
import AddTranslationDictionaryItemForm from '@settings/_lib/components/dictionary/dictionary-form/add-translation-dictionary-form';
import DictionaryTable from '@settings/_lib/components/dictionary/dictionary-table/dictionary-table';
import {useDisclosure} from '@mantine/hooks';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {getDictionaryFilterFormSchema} from '@settings/_lib/utils/dictionary-schema';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import {Box} from '@mantine/core';

const DictionaryPage = (): React.ReactNode => {
	const [
		isAddDictionaryModalOpen,
		{open: openAddDictionaryModal, close: closeAddDictionaryModal}
	] = useDisclosure(false);
	const t = useTranslations('settings_dictionary');
	const {loadingDictionary, dictionaryData, errorDictionary} =
		useDictionary();
	const {page, pages, totalDocs} = dictionaryData || {
		page: 0,
		pages: 0,
		totalDocs: 0
	};

	return (
		<>
			<KbPrimaryListLayout
				headerSecondaryChildren={
					<DictionaryHeader
						onClickAddButton={openAddDictionaryModal}
					/>
				}
				isLoading={loadingDictionary}
				page={page}
				pages={pages}
				error={errorDictionary}
				totalDocs={totalDocs}
				filterSchemaProps={{
					filterSchema: getDictionaryFilterFormSchema({t}),
					apiLink: DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES
				}}
			>
				<Box w={{base: '100%', md: 'calc(100vw - 420px)'}}>
					<DictionaryTable isLoading={loadingDictionary} />
				</Box>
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
