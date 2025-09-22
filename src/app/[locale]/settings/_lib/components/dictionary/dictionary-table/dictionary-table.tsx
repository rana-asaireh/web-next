import {getDictionaryTableHeadSchema} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {useMantineTheme} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbTable} from '@bloovo/web-core/ui';

const DictionaryTable = ({
	isLoading
}: {
	isLoading: boolean;
}): React.ReactNode => {
	const theme = useMantineTheme();
	const t = useTranslations('settings_dictionary');
	const {getDictionaryTableBodyData, dictionaryData} = useDictionary();
	const {docs} = dictionaryData || {
		docs: [],
		page: 0,
		totalPages: 0
	};
	const tableHead = getDictionaryTableHeadSchema({t});
	const tableBody = getDictionaryTableBodyData({
		data: docs || []
	});

	return (
		<KbTable
			tableHead={tableHead}
			tableRows={tableBody}
			isLoading={isLoading}
			withColumnBorders={false}
			striped={true}
			stripedColor="body.1"
			styles={{
				th: {
					backgroundColor: theme.colors.primary[0]
				}
			}}
		/>
	);
};

export default DictionaryTable;
