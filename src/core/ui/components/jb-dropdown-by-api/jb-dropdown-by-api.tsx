import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import useJbDropdownByApi from './hooks/use-jb-dropdown-by-api';
import {InputSchema} from '../models/input-base.type';

const JbDropdownByApi = ({
	schema,
	onInputChange
}: {
	schema: InputSchema;
	onInputChange?: ({inputName}: {inputName: string}) => void;
}): React.ReactNode => {
	const {options, setSearchValue, updateOptionsList, selectedOptions} =
		useJbDropdownByApi({
			fetchByApi: schema.fetchByApi || ''
		});

	return (
		<JbInputsRenderer
			inputSchema={{...schema, options, selectedOptions}}
			onSearch={(searchValue) => setSearchValue(searchValue)}
			onInputChange={onInputChange}
			onValueMissingFromOptions={(value) => updateOptionsList({value})}
		/>
	);
};

export default JbDropdownByApi;
