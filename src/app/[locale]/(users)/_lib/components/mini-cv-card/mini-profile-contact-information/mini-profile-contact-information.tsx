import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Flex, Group, Stack, Text, Title} from '@mantine/core';
import {IconDeviceMobile, IconMail} from '@tabler/icons-react';
import EmployerProfileSocialMedia from '@users/_lib/components/employer/employer-profile-cover/employer-profile-social-media';
import {IApplicantContactInformation} from '@users/_lib/models/applicant-data.interface';
import {useTranslations} from 'next-intl';

const MiniProfileContactInformation = ({
	applicantContactInformation
}: {
	applicantContactInformation?: IApplicantContactInformation;
}): React.ReactNode => {
	const t = useTranslations('jobs');

	return (
		<Stack gap="xs">
			<Title order={6} fz={16} fw={600}>
				{t('contact_information')}
			</Title>
			<Group wrap="nowrap" gap="xs" align="start">
				<Flex mt="4px">
					<IconMail size="1rem" color="var(--mantine-color-info-5)" />
				</Flex>
				<Text c={LAYOUT_COLORS.SUB_HEADING} className="text-wrap">
					{applicantContactInformation?.email}
				</Text>
			</Group>
			<Group gap="xs">
				<IconDeviceMobile
					size="1rem"
					color="var(--mantine-color-info-5)"
				/>
				<Text c={LAYOUT_COLORS.SUB_HEADING} className="phone-unicode">
					{applicantContactInformation?.mobileNumber || '-'}
				</Text>
			</Group>
			<Flex>
				<EmployerProfileSocialMedia
					employerContactData={
						applicantContactInformation?.socialLinks
					}
				/>
			</Flex>
		</Stack>
	);
};

export default MiniProfileContactInformation;
