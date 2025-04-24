import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import JobseekerTagCard from '@users/_lib/components/jobseeker/jobseeker-tags/tag-card/jobseeker-tag-card';
import {Flex} from '@mantine/core';

const JobseekerTags: React.FC<{tags: {label: string}[]}> = ({tags}) => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('tags')}>
			<Flex gap="sm" justify="flex-start" align="center" wrap="wrap">
				{tags.map((tag, index) => (
					<JobseekerTagCard key={index} label={tag.label} />
				))}
			</Flex>
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerTags;
