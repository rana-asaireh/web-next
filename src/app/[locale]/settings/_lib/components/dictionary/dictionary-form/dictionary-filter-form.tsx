'use client';

import PrimaryFilterWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-wrapper';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {useSearchParams} from 'next/navigation';
import {getDictionaryFilterFormSchema} from '@settings/_lib/utils/dictionary-schema';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';

const DictionaryFilterForm = ({
	t
}: {
	t: ITranslateFunction;
}): React.ReactNode => {
	const searchParamsUrl = Object.fromEntries(useSearchParams().entries());
	const dictionaryFilterSchema = getDictionaryFilterFormSchema({t});

	return (
		<PrimaryFilterWrapper
			filterSchema={dictionaryFilterSchema}
			searchParams={searchParamsUrl}
			apiLink={DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES}
			updateOnSubmit={true}
		/>
	);
};

export default DictionaryFilterForm;
