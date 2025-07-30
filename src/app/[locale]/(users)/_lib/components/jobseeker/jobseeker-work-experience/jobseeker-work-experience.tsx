import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {Stack} from '@mantine/core';
import RolesAndResponsibilities from '@users/_lib/components/jobseeker/jobseeker-work-experience/roles-and-responsibilities/jobseeker-roles-and-responsibilities';
import JobseekerWorkExperienceDetails from '@users/_lib/components/jobseeker/jobseeker-work-experience/work-experience-details/jobseeker-work-experience-details';
import {KbNoResult} from '@bloovo/web-core/ui';
import {IFormattedWorkExperience} from '@users/_lib/models/jobseeker.interface';

const JobseekerWorkExperience = ({
	workExperience
}: {
	workExperience: IFormattedWorkExperience[];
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
				<KbNoResult label={t('no_available_data')} />
			)}
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerWorkExperience;
