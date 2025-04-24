import {Flex} from '@mantine/core';
import TopSearchWrapper from '@/core/ui/components/jb-top-shared-bar/top-search-wrapper';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';
import useSelectListItemsCheckbox from '@core/ui/components/jb-select-list-items-checkbox/hooks/use-select-list-items-checkbox';
import {IResetConfig} from '@core/ui/components/jb-top-shared-bar/models/top-search-primary-input.interface';
import {InputSchema} from '@core/ui/components/models/input-base.type';

const SearchTopBar = ({
	resetConfig,
	schema
}: {
	resetConfig?: IResetConfig;
	schema?: InputSchema[];
}): React.ReactElement => {
	const {resetSelections} = useSelectListItemsCheckbox();

	return (
		<TopSearchWrapper>
			<Flex justify={{md: 'flex-end'}} gap="sm">
				<TopSearchPrimaryInput
					onChange={resetSelections}
					resetConfig={resetConfig}
					schema={schema}
				/>
			</Flex>
		</TopSearchWrapper>
	);
};

export default SearchTopBar;
