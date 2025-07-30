'use client';

import {Box, Flex, Title} from '@mantine/core';
import {
	getAddNewDictionaryButtonSchema,
	getDictionaryFilterFormSchema,
	getSyncDictionaryButtonSchema
} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {useTranslations} from 'next-intl';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import {useSearchParams} from 'next/navigation';
import {DICTIONARY_LINKS} from '../../../constants/api';
import {KbButton, TopSearchWrapper} from '@bloovo/web-core/ui';

const DictionaryHeader = ({
	onClickAddButton
}: {
	onClickAddButton: () => void;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const {isLoadingSyncDictionary, syncTranslation} = useDictionary();

	return (
		<>
			<Flex
				gap={{base: 'md', sm: 'none'}}
				align={{sm: 'center'}}
				direction={{base: 'column', sm: 'row'}}
				justify="space-between"
			>
				<Title order={6}>{t('title')}</Title>
				<KbButton
					schema={getAddNewDictionaryButtonSchema({t})}
					onClick={onClickAddButton}
				/>
			</Flex>
			<TopSearchWrapper>
				<Flex
					gap={{base: 'md', sm: 'none'}}
					align={{sm: 'center'}}
					direction={{base: 'column', sm: 'row'}}
					justify="space-between"
				>
					<KbTopSearchPrimaryInput />
					<Flex gap="sm">
						<Box w="100%">
							<KbDrawerFilterWrapper
								searchParamsUrl={Object.fromEntries(
									useSearchParams()?.entries()
								)}
								filterSchema={getDictionaryFilterFormSchema({
									t
								})}
								apiLink={
									DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES
								}
							/>
						</Box>
						<Box w="100%">
							<KbButton
								schema={{
									...getSyncDictionaryButtonSchema({t}),
									loading: isLoadingSyncDictionary
								}}
								onClick={syncTranslation}
							/>
						</Box>
					</Flex>
				</Flex>
			</TopSearchWrapper>
		</>
	);
};

export default DictionaryHeader;
