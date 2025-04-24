import {IJobsList} from '@jobs/_lib/models/jobs-list';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';

export type PrimaryFilterListType =
	| IJobsList
	| IJobApplications
	| ICandidateSearchList;
