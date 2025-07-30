import {InputSchema, KbDropdownByApi} from '@bloovo/web-core/ui';
import useJobTemplateDropdown from '../hooks/use-job-template-dropdown';

const JobTemplateDropdown = ({
	schema
}: {
	schema: InputSchema;
}): React.ReactNode => {
	const {getDataByTemplateId} = useJobTemplateDropdown();

	return (
		<KbDropdownByApi
			schema={{...schema}}
			onInputChange={getDataByTemplateId}
		/>
	);
};

export default JobTemplateDropdown;
