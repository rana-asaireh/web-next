import ProcessLogs from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/process-logs';
import {useParams} from 'next/navigation';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';

const HiringProcessLogsWrapper = (): React.ReactNode => {
	const {applicant, jobPost} = useInternalStages();
	const params = useParams();
	const applicationId =
		params?.['application-id'] || (applicant?._id as string);

	return (
		<ProcessLogs
			applicationId={applicationId as string}
			jobTitle={jobPost?.jobInformation?.jobTitle}
			fullName={applicant?.fullName || ''}
		/>
	);
};

export default HiringProcessLogsWrapper;
