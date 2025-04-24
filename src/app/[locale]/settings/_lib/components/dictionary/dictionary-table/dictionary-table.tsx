import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';
import JbTable from '@/core/ui/components/jb-table/jb-table';
import {Box, Flex, Text} from '@mantine/core';
import {getDictionaryTableHeadSchema} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {useTranslations} from 'next-intl';

const DictionaryTable = ({
	queryString,
	isLoading
}: {
	queryString: string;
	isLoading: boolean;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const {errorDictionary, getDictionaryTableBodyData, dictionaryData} =
		useDictionary();
	const {pages, page, docs} = dictionaryData || {};
	const tableHead = getDictionaryTableHeadSchema({t});
	const tableBody = getDictionaryTableBodyData({
		data: docs || []
	});

	return (
		<>
			<JbTable
				tableHead={tableHead}
				tableRows={tableBody}
				isLoading={isLoading}
			/>
			{!isLoading && !docs?.length && (
				<Box h={{xs: '70vh'}} mt="-lg">
					<JbNoResultWrapper />
				</Box>
			)}
			{!!pages && !!page && (
				<Flex justify="flex-end" mt="lg">
					<JbPagination
						page={page}
						pages={pages}
						queryString={queryString}
					/>
				</Flex>
			)}
			{errorDictionary?.message && (
				<JbBlockquoteMessage>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>
						{errorDictionary?.message}
					</Text>
				</JbBlockquoteMessage>
			)}
		</>
	);
};

export default DictionaryTable;
