import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IJobDoc} from '@jobs/_lib/models/job-doc';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import dayjs from 'dayjs';

const checkIsJobExpired = ({expiryDate}: {expiryDate?: string}) => {
	const today = new Date();
	const isExpiringToday =
		!!expiryDate && dayjs(expiryDate).isSame(today, 'day');
	const isAlreadyExpired =
		!!expiryDate && dayjs(expiryDate).isBefore(today, 'day');

	return isAlreadyExpired || isExpiringToday;
};
const checkIsJobStarted = ({startDate}: {startDate?: string}) => {
	const date = new Date();

	return !!startDate && dayjs(startDate).isBefore(date, 'day');
};
const useInviteSuggestedDisabled = ({
	jobPost
}: {
	jobPost: string;
}): {
	isDisabled: boolean;
} => {
	const {data} = useKbFetch<{data: IJobDoc}>({
		url: jobPost
			? `${JOBS_API_LINKS.GET_JOB_BY_ID}`.replace('{id}', jobPost)
			: ''
	});
	const {expiryDate, startDate} = data?.data.jobInformation ?? {};
	const isJobExpired = checkIsJobExpired({expiryDate});
	const isJobStarted = checkIsJobStarted({startDate});

	return {
		isDisabled: isJobExpired || !isJobStarted
	};
};
export default useInviteSuggestedDisabled;
