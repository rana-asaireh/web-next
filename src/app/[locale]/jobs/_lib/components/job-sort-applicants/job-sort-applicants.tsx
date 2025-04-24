import React from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {useFormContext} from 'react-hook-form';
import {
	getJobSortApplicantsBySchema,
	getJobSortApplicantsTypeSchema
} from '@jobs/_lib/utils/job-sort-applicants-schema';
import {useTranslations} from 'next-intl';
import useJobSortApplicants from '@jobs/_lib/components/job-sort-applicants/hooks/use-job-sort-applicants';
import {Box, Flex} from '@mantine/core';

const JobSortApplicants = (): React.ReactNode => {
	const {getValues, setValue} = useFormContext();
	const t = useTranslations('jobs');
	const {
		updateJobSortApplicantsInUrl,
		updateJobSortApplicantsTypeInUrl,
		options
	} = useJobSortApplicants({getValues, setValue, t});

	const jobSortApplicantsBySchema = getJobSortApplicantsBySchema({t});
	const jobSortApplicantsTypeSchema = getJobSortApplicantsTypeSchema({
		options
	});

	return (
		<Flex
			gap="sm"
			align={{sm: 'center'}}
			justify={{base: 'space-between', lg: 'flex-end'}}
			direction={{base: 'column', sm: 'row'}}
		>
			<JbInputsRenderer
				inputSchema={jobSortApplicantsTypeSchema}
				onInputChange={updateJobSortApplicantsTypeInUrl}
			/>
			<Box miw={265}>
				<JbInputsRenderer
					inputSchema={jobSortApplicantsBySchema}
					onInputChange={updateJobSortApplicantsInUrl}
				/>
			</Box>
		</Flex>
	);
};
export default JobSortApplicants;
