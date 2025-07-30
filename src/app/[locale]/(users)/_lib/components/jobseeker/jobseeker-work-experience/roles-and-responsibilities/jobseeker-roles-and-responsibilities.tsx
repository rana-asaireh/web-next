import React from 'react';
import {useTranslations} from 'next-intl';
import {List, ListItem} from '@mantine/core';
import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';

const JobseekerRolesAndResponsibilities = ({
	rolesAndResponsibilites
}: {
	rolesAndResponsibilites: string[];
}): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper
			size="sm"
			title={t('roles_and_responsibilities')}
		>
			<List
				mb="md"
				pe="md"
				spacing="sm"
				listStyleType="square"
				size="sm"
				styles={{
					item: {
						color: 'var(--mantine-primary-color-filled)'
					},
					itemLabel: {
						color: 'var(--mantine-color-misc-4)'
					}
				}}
			>
				{rolesAndResponsibilites?.map((role, index) => {
					return (
						<ListItem
							className="break-word"
							key={`${role}-${index}`}
						>
							{role}
						</ListItem>
					);
				})}
			</List>
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerRolesAndResponsibilities;
