import JbDropdownByApi from '@/core/ui/components/jb-dropdown-by-api/jb-dropdown-by-api';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import useJobTemplateDropdown from '../hooks/use-job-template-dropdown';

const JobTemplateDropdown = ({
	schema
}: {
	schema: InputSchema;
}): React.ReactNode => {
	const {getDataByTemplateId} = useJobTemplateDropdown();

	return (
		<JbDropdownByApi
			schema={{...schema}}
			onInputChange={getDataByTemplateId}
		/>
	);
};

export default JobTemplateDropdown;
