import {getDictionaryTableHeadSchema} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {useTranslations} from 'next-intl';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';

const DictionaryTable = ({
	isLoading
}: {
	isLoading: boolean;
}): React.ReactNode => {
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
			layout="auto"
		/>
	);
};

export default DictionaryTable;
