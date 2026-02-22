import JobseekerCoursesCard from '@graduates/_lib/components/jobseeker-courses/jobseeker-courses-card';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import JobSeekerCoursesLoading from './job-seeker-courses-loading';

const JobSeekerCoursesList = (): React.ReactNode => {
	return (
		<KbPrimaryListLayout
			// isLoading={true}
			contentLoading={<JobSeekerCoursesLoading />}
			page={1}
			pages={1}
			totalDocs={0}
			error={null}
			// headerSecondaryChildren={<SurveyBuilderListHeader handleCreate={onClickCreateButton} />}
			numberOfRightActions={2}
			//TODO: change when the API is ready
			searchResetConfig={{keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL_SURVEYS]}}
			searchCustomConfigs={{customSearchKey: 'name'}}
		>
			<JobseekerCoursesCard />
		</KbPrimaryListLayout>
	);
};

export default JobSeekerCoursesList;
