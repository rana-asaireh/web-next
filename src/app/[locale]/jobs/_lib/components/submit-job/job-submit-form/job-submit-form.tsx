import SubmitJobFormCard from '@jobs/_lib/components/submit-job/submit-job-form-card/submit-job-form-card';
import {Box, Divider} from '@mantine/core';
import SubmitJobSkills from '@jobs/_lib/components/submit-job/submit-job-skills/submit-job-skills';
import SubmitJobBenefits from '@jobs/_lib/components/submit-job/submit-job-benefits/submit-job-benefits';
import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {
	getJobAdditionalInformationSchema,
	getJobInformationSchema
} from '@jobs/_lib/schemas/job-submit-schema/job-submit-information-schema';
import {
	getDescriptionSchema,
	getJobRequirementsSchema,
	getSummarySchema
} from '@jobs/_lib/schemas/job-submit-schema/job-submit-schema';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';

const JobSubmitForm = (): ReactNode => {
	const t = useTranslations('jobs');
	const {lookupType} = useUserLookupType();
	const jobInformationSchema = getJobInformationSchema({
		t,
		lookupType
	});
	const jobAdditionalInformationSchema = getJobAdditionalInformationSchema({
		t,
		lookupType
	});
	const summarySchema = getSummarySchema({t});
	const descriptionSchema = getDescriptionSchema({t});
	const jobRequirementsSchema = getJobRequirementsSchema({t});
	// const fillUsingAiButton: IKbButton = {
	// 	label: t('fill_using_ai'),
	// 	variant: 'gradient',
	// 	rightSection: <IconSparkles></IconSparkles>
	// };

	return (
		<>
			<Box mb="md">
				<SubmitJobFormCard
					schema={jobInformationSchema}
				></SubmitJobFormCard>
			</Box>
			{/* <Container fluid my='md' p={0}>
				<KbButton schema={fillUsingAiButton} />
			</Container> */}
			<SubmitJobFormCard
				schema={jobAdditionalInformationSchema}
				submitJobFormCardClassName="radius-bottom-0"
			></SubmitJobFormCard>
			<Divider />
			<SubmitJobSkills></SubmitJobSkills>
			<Divider />
			<SubmitJobFormCard
				schema={summarySchema}
				submitJobFormCardClassName="radius-0"
				isTitleWithAstrict={true}
			></SubmitJobFormCard>
			<Divider />
			<SubmitJobFormCard
				schema={descriptionSchema}
				submitJobFormCardClassName="radius-0"
				isTitleWithAstrict={true}
			></SubmitJobFormCard>
			<Divider />
			<SubmitJobFormCard
				schema={jobRequirementsSchema}
				submitJobFormCardClassName="radius-0"
				isTitleWithAstrict={true}
			></SubmitJobFormCard>
			<Divider />
			<SubmitJobBenefits></SubmitJobBenefits>
			<Divider></Divider>
		</>
	);
};

export default JobSubmitForm;
