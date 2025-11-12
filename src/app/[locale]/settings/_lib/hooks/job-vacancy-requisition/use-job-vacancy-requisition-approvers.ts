import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';

const useJobVacancyRequisitionApprovers = (): {
	approvers?: {approver_id: string[]}[];
	isLoading?: boolean;
} => {
	const {data: approversData, isLoading} = useKbFetch<{
		final_approvers: {
			approvers: IAdminUserData[];
		}[];
	}>({
		url: JOB_VACANCY_REQUISITION_API_LINKS.JOB_VACANCY_REQUISITION_CREATE
	});

	/**
	 *  Populate approvers and counter from API data
	 */
	// const initializeApproversData = () => {
	const approvers = approversData?.final_approvers.map((group) => ({
		approver_id: group.approvers.map((approver) => approver._id)
	}));

	return {
		approvers,
		isLoading
	};
};

export default useJobVacancyRequisitionApprovers;
