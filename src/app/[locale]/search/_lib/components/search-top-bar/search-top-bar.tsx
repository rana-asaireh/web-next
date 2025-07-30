import {Flex} from '@mantine/core';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {
	IResetConfig,
	InputSchema,
	useSelectListItemsCheckbox,
	TopSearchWrapper
} from '@bloovo/web-core/ui';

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
				<KbTopSearchPrimaryInput
					onChange={resetSelections}
					resetConfig={resetConfig}
					schema={schema}
				/>
			</Flex>
		</TopSearchWrapper>
	);
};

export default SearchTopBar;
