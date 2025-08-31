import {Box, Flex, Text} from '@mantine/core';
import {getDictionaryTableHeadSchema} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useMantineTheme} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {
	KbBlockquoteMessage,
	KbNoResultWrapper,
	KbTable
} from '@bloovo/web-core/ui';

const DictionaryTable = ({
	queryString,
	isLoading
}: {
	queryString: string;
	isLoading: boolean;
}): React.ReactNode => {
	const theme = useMantineTheme();
	const t = useTranslations('settings_dictionary');
	const {errorDictionary, getDictionaryTableBodyData, dictionaryData} =
		useDictionary();
	const {totalPages, page, docs} = dictionaryData || {
		docs: [],
		page: 0,
		totalPages: 0
	};
	const tableHead = getDictionaryTableHeadSchema({t});
	const tableBody = getDictionaryTableBodyData({
		data: docs || []
	});

	return (
		<>
			<KbTable
				tableHead={tableHead}
				tableRows={tableBody}
				isLoading={isLoading}
				withColumnBorders={false}
				striped={true}
				stripedColor="misc.1"
				styles={{
					th: {
						backgroundColor: theme.colors.primary[0]
					}
				}}
			/>
			{!isLoading && !docs?.length && (
				<Box h={{xs: '70vh'}} mt="-lg">
					<KbNoResultWrapper />
				</Box>
			)}
			{!!totalPages && !!page && (
				<Flex justify="flex-end" mt="lg">
					<KbPagination
						page={page}
						pages={totalPages}
						queryString={queryString}
					/>
				</Flex>
			)}
			{errorDictionary?.message && (
				<KbBlockquoteMessage>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>
						{errorDictionary?.message}
					</Text>
				</KbBlockquoteMessage>
			)}
		</>
	);
};

export default DictionaryTable;
