import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {Stack} from '@mantine/core';
import RolesAndResponsibilities from '@users/_lib/components/jobseeker/jobseeker-work-experience/roles-and-responsibilities/jobseeker-roles-and-responsibilities';
import JobseekerWorkExperienceDetails from '@users/_lib/components/jobseeker/jobseeker-work-experience/work-experience-details/jobseeker-work-experience-details';
import JbNoResult from '@core/ui/components/jb-no-result-found/jb-no-result';

const JobseekerWorkExperience = ({
	workExperience
}: {
	workExperience: {
		id: string;
		company: string;
		jobTitle: string;
		sector: string;
		functionalArea: string;
		city: string;
		country: string;
		startDate: string;
		endDate: string;
		rolesAndResponsibilities: string[];
		currentlyWorking: boolean;
	}[];
}): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('work_experience')}>
			{workExperience?.length ? (
				<Stack>
					{workExperience?.map((work) => {
						return (
							<Stack key={work?.id}>
								<JobseekerWorkExperienceDetails
									workExperience={work}
								/>
								{!!work?.rolesAndResponsibilities?.length && (
									<RolesAndResponsibilities
										rolesAndResponsibilites={
											work?.rolesAndResponsibilities
										}
									/>
								)}
							</Stack>
						);
					})}
				</Stack>
			) : (
				<JbNoResult label={t('no_available_data')} />
			)}
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerWorkExperience;
