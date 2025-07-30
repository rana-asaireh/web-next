'use client';

import DictionaryHeader from '@settings/_lib/components/dictionary/dictionary-header/dictionary-header';
import AddTranslationDictionaryItemForm from '@settings/_lib/components/dictionary/dictionary-form/add-translation-dictionary-form';
import DictionaryTable from '@settings/_lib/components/dictionary/dictionary-table/dictionary-table';
import {useDisclosure} from '@mantine/hooks';
import {use} from 'react';
import {Stack} from '@mantine/core';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

const DictionaryPage = ({
	searchParams
}: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const [
		isAddDictionaryModalOpen,
		{open: openAddDictionaryModal, close: closeAddDictionaryModal}
	] = useDisclosure(false);
	const queryString = convertSearchParamsToQueryString({
		searchParams: use(searchParams)
	});
	const {loadingDictionary} = useDictionary();

	return (
		<Stack>
			<DictionaryHeader onClickAddButton={openAddDictionaryModal} />
			<DictionaryTable
				isLoading={loadingDictionary}
				queryString={queryString}
			/>
			{isAddDictionaryModalOpen && (
				<AddTranslationDictionaryItemForm
					openedAddedDictionary={isAddDictionaryModalOpen}
					closeAddDictionaryModal={closeAddDictionaryModal}
				/>
			)}
		</Stack>
	);
};
export default DictionaryPage;
