import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import JbNoResult from '@core/ui/components/jb-no-result-found/jb-no-result';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {Stack, Text} from '@mantine/core';
import {IFormattedProjects} from '@users/_lib/models/jobseeker.interface';

const JobseekerProjects = ({
	projects
}: {
	projects: IFormattedProjects[];
}): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('projects')}>
			{projects?.length ? (
				projects.map((project) => (
					<Stack
						key={project._id}
						c={LAYOUT_COLORS.SUB_HEADING}
						gap={0}
					>
						<Text
							size="sm"
							fw="bold"
							pb="xs"
							c={LAYOUT_COLORS.HEADING}
						>
							<Text component="span" pe="xs" fw="bold">
								{t('title')}:
							</Text>
							{project.title}
						</Text>
						<Text size="sm">
							<Text component="span" pe="xs">
								{t('description')}:
							</Text>
							{project.description}
						</Text>
					</Stack>
				))
			) : (
				<JbNoResult label={t('no_available_data')} />
			)}
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerProjects;
