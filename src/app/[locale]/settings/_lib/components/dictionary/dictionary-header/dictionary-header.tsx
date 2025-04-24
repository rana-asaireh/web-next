'use client';

import JbButton from '@/core/ui/components/jb-button/jb-button';
import {Box, Flex, Title} from '@mantine/core';
import {
	getAddNewDictionaryButtonSchema,
	getDictionaryFilterButtonSchema,
	getSyncDictionaryButtonSchema
} from '@settings/_lib/utils/dictionary-schema';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';
import JbDrawer from '@/core/ui/components/jb-drawer/jb-drawer';
import {useDisclosure} from '@mantine/hooks';
import DictionaryFilterForm from '@settings/_lib/components/dictionary/dictionary-form/dictionary-filter-form';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import TopSearchWrapper from '@/core/ui/components/jb-top-shared-bar/top-search-wrapper';
import {useTranslations} from 'next-intl';

const DictionaryHeader = ({
	onClickAddButton
}: {
	onClickAddButton: () => void;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const [
		isFilterDictionaryOpened,
		{open: openDictionaryFilter, close: closeDictionaryFilter}
	] = useDisclosure(false);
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
				<JbButton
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
					<TopSearchPrimaryInput />
					<Flex gap="sm">
						<Box w="100%">
							<JbButton
								schema={getDictionaryFilterButtonSchema({
									t
								})}
								onClick={openDictionaryFilter}
							/>
						</Box>
						<Box w="100%">
							<JbButton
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

			<JbDrawer
				onClose={closeDictionaryFilter}
				opened={isFilterDictionaryOpened}
				withHeader
				size="md"
				title={t('filter')}
				lockScroll={false}
			>
				<DictionaryFilterForm t={t} />
			</JbDrawer>
		</>
	);
};

export default DictionaryHeader;
