import JobseekerProfileCardWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-card-wrapper';
import {useTranslations} from 'next-intl';
import {IFormattedCertificates} from '@users/_lib/models/jobseeker.interface';
import {Flex, Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import JobseekerDateFormater from '@users/_lib/components/jobseeker/jobseeker-date-formater/jobseeker-date-formater';
import JobseekerCertificatePreview from '@users/_lib/components/jobseeker/jobseeker-certificate-preview/jobseeker-certificate-preview';
import {KbNoResult} from '@bloovo/web-core/ui';
import {getUserFullAddress} from '@bloovo/web-core/utils';

const JobseekerCertificates = ({
	certificates
}: {
	certificates: IFormattedCertificates[];
}): React.ReactNode => {
	const t = useTranslations('job_seeker');

	return (
		<JobseekerProfileCardWrapper title={t('certificates')}>
			{certificates?.length ? (
				certificates?.map((certificate) => {
					return (
						<Flex
							key={certificate?._id}
							justify="space-between"
							direction={{base: 'column-reverse', sm: 'row'}}
							gap="xs"
							wrap="wrap"
						>
							<Stack c={LAYOUT_COLORS.SUB_HEADING} gap="xs">
								<Text
									size="sm"
									fw="bold"
									c={LAYOUT_COLORS.HEADING}
								>
									<Text component="span" pe="xs">
										{t('title')}:
									</Text>
									{certificate?.courseTitle}
								</Text>

								<Flex>
									<Text size="sm" pe="xs">
										{t('date')}:
									</Text>
									<JobseekerDateFormater
										endDate={certificate?.endDate}
										startDate={certificate?.startDate}
									/>
								</Flex>
								<Text size="sm">
									<Text component="span" pe="xs">
										{t('locations')}:
									</Text>
									{getUserFullAddress({
										country: certificate?.country,
										city: certificate?.city,
										t
									}) || ' - '}
								</Text>
							</Stack>
							<Flex justify="flex-end">
								<JobseekerCertificatePreview
									certificateId={
										certificate?.certificate?._id
									}
								/>
							</Flex>
						</Flex>
					);
				})
			) : (
				<KbNoResult label={t('no_available_data')} />
			)}
		</JobseekerProfileCardWrapper>
	);
};

export default JobseekerCertificates;
