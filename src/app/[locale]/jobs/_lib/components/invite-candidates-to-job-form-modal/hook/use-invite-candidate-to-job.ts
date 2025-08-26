import {SetStateAction, useState} from 'react';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobPostCandidateSearchDocs} from '@jobs/_lib/models/job-post-candidate-search.interface';
import {useDebouncedState} from '@mantine/hooks';
import {useParams, useSearchParams} from 'next/navigation';
import {IGetJobPostList} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {CandidateSourceToApplyInvite} from '@jobs/_lib/models/candidate-source.type';
import {clearParamsFromSearchParams} from '@search/_lib/components/utils/extended-search-params';
import {useCurrentUser} from '@providers/current-user-provider';
import {isAdmin} from '@users/_lib/utils/user-type';
import {useError} from '@bloovo/web-core/hooks';
import {
	Errors,
	LANGUAGES_ABBREVIATION,
	UserType
} from '@bloovo/web-core/models';
import {IKbOption} from '@bloovo/web-core/ui';
import {
	appendQueryParam,
	appendAdditionalParamsIntoUrlQuery,
	kbFetch
} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {UserType} from '@users/_lib/models/user.type';

const useInviteCandidateToJob = ({
	candidateSourceToApplyInvite
}: {
	candidateSourceToApplyInvite?: CandidateSourceToApplyInvite;
}): {
	searchValue: string;
	setSearchValue: (newValue: SetStateAction<string>) => void;
	options: IKbOption[];
	error: Error | null;
	getDropdownJobPosts: ({
		candidatesIds,
		isSelectAllPagesSelected,
		newSearchValue
	}: IGetJobPostList) => void;
} => {
	const {user} = useCurrentUser();
	const searchParams = useSearchParams();
	const params = useParams();
	const jobId = params?.['jobId'] as string;
	const [searchValue, setSearchValue] = useDebouncedState('', 200);
	const [jobseekers, setJobseekers] = useState<string[]>([]);
	const {error, setErrors, resetErrors} = useError();
	const [options, setOptions] = useState<
		{id: string; value: string; label: string}[]
	>([]);

	const generateJobPostsDropdownQueryToInviteCandidatesTo = ({
		isSelectAllPagesSelected,
		newSearchValue = ''
	}: IGetJobPostList): string => {
		const baseParams =
			`${appendQueryParam({key: 'jobPost', value: jobId})}${appendQueryParam({key: 'source', value: candidateSourceToApplyInvite})}${appendQueryParam(
				{
					key: 'jobTitle',
					value: newSearchValue
				}
			)}`.trim();
		if (isSelectAllPagesSelected) {
			const selectAllPagesParam = !jobseekers?.length
				? '&selectAllPages=true'
				: '';
			const keysToClear = ['jobPost', 'page'];
			const updatedSearchParams = clearParamsFromSearchParams({
				searchParams,
				keysToClear
			});

			return appendAdditionalParamsIntoUrlQuery({
				searchParams: updatedSearchParams,
				additionalParams: `${baseParams}${selectAllPagesParam}`
			});
		}

		return `${baseParams}`;
	};

	const lang = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const generateOptionsFromData = (data: IJobPostCandidateSearchDocs) => {
		return (
			data?.docs?.map(
				({_id, jobInformation: {jobTitle}, companyTranslations}) => ({
					id: _id,
					value: _id,
					label: getOptionLabel({
						jobTitle,
						companyName:
							(companyTranslations?.[lang]
								?.companyName as string) || '',
						userType: user?.type as UserType
					})
				})
			) || []
		);
	};

	const getOptionLabel = ({
		jobTitle,
		companyName,
		userType
	}: {
		jobTitle: string;
		companyName: string;
		userType: UserType;
	}) => {
		return isAdmin({userType}) ? `${jobTitle} - ${companyName}` : jobTitle;
	};

	const getJobseekersPayload = ({
		jobseekers,
		candidatesIds,
		isSelectAllPagesSelected
	}: {
		candidatesIds?: string[];
		jobseekers?: string[];
		isSelectAllPagesSelected?: boolean;
	}): string[] => {
		if (candidatesIds?.length && !isSelectAllPagesSelected) {
			return candidatesIds;
		}
		if (jobseekers?.length && isSelectAllPagesSelected) {
			return jobseekers;
		}

		return [];
	};

	const getDropdownJobPosts = async ({
		candidatesIds,
		isSelectAllPagesSelected,
		newSearchValue = ''
	}: IGetJobPostList): Promise<void> => {
		resetErrors();
		setSearchValue(newSearchValue);
		const queryJobPost = generateJobPostsDropdownQueryToInviteCandidatesTo({
			isSelectAllPagesSelected,
			newSearchValue
		});

		try {
			const fetchJobPostsUrl =
				JOBS_API_LINKS.JOB_POST_OF_CANDIDATE.replace(
					'{query}',
					queryJobPost
				);

			const jobseekersPayload = getJobseekersPayload({
				candidatesIds,
				jobseekers,
				isSelectAllPagesSelected
			});

			kbFetch<IJobPostCandidateSearchDocs>(fetchJobPostsUrl, {
				method: 'POST',
				payload: {
					jobseekers: jobseekersPayload
				}
			}).then((data) => {
				if (data?.jobseekers?.length) {
					setJobseekers(data.jobseekers);
				}
				setOptions(generateOptionsFromData(data));
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		searchValue,
		setSearchValue,
		options,
		getDropdownJobPosts,
		error
	};
};

export default useInviteCandidateToJob;
