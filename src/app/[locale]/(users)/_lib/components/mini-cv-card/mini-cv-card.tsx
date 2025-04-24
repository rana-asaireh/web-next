import {Box, Card, Divider, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import MiniCvCardSkills from './mini-cv-card-skills';
import MiniCvCardImage from './mini-cv-card-image';
import MiniProfileCvPreview from '@users/_lib/components/mini-cv-card/mini-profile-cv-preview/mini-profile-cv-preview';
import MiniProfileContactInformation from './mini-profile-contact-information/mini-profile-contact-information';
import CandidateOtherInformation from './candidate-other-information/candidate-other-information';
import {
	IApplicantContactInformation,
	IApplicantLanguages,
	IApplicantOtherInformation,
	IApplicantSkills,
	IProfileImageOverlayData,
	IUserProfilePictureData
} from '@users/_lib/models/applicant-data.interface';
import MiniCvCardLanguages from '@users/_lib/components/mini-cv-card/mini-cv-card-languages';
import JbVideo from '@core/ui/components/jb-video/jb-video';
import MiniPersonalityAssessmentInviteCard from '@users/_lib/components/mini-cv-card/mini-personality-assessment-invite-card/mini-personality-assessment-invite-card';

//TODO::as discussed with Ihab if need more param later pls pass all candidate object instead
const MiniCvCard = ({
	applicantData,
	hidePersonalityAssessment = true
}: {
	applicantData?: {
		profilePictureData?: IUserProfilePictureData;
		profileImageOverlayData?: IProfileImageOverlayData;
		applicantContactInformation?: IApplicantContactInformation;
		applicantOtherInformation?: IApplicantOtherInformation;
		applicantSkills?: IApplicantSkills;
		applicantLanguages?: IApplicantLanguages;
		applicantCv?: string;
		applicantProfileVideo?: string;
	};
	hidePersonalityAssessment?: boolean;
}): React.ReactNode => {
	const t = useTranslations('jobs');

	const {
		applicantOtherInformation,
		profilePictureData,
		profileImageOverlayData,
		applicantContactInformation,
		applicantSkills,
		applicantLanguages,
		applicantProfileVideo,
		applicantCv
	} = applicantData || {};

	return (
		<Card px={0}>
			<Stack>
				<Box px="md">
					<MiniCvCardImage
						profilePictureData={profilePictureData}
						profileImageOverlayData={profileImageOverlayData}
					/>
				</Box>
				<Divider />
				{!!applicantCv && (
					<>
						<Box px="md">
							<MiniProfileCvPreview cv={applicantCv} />
						</Box>
						<Divider />
					</>
				)}
				<Box px="md">
					<MiniProfileContactInformation
						applicantContactInformation={
							applicantContactInformation
						}
					/>
				</Box>
				{(applicantOtherInformation?.createdAt ||
					applicantOtherInformation?.lastLoginDate) && (
					<>
						<Divider />
						<Title order={6} px="md" fw="bold">
							{t('other_information')}
						</Title>
					</>
				)}
				<Box px="md">
					<CandidateOtherInformation
						applicantOtherInformation={applicantOtherInformation}
					/>
				</Box>

				<Divider />
				<Title order={6} px="md" fw="bold">
					{t('skills')}
				</Title>
				<Box px="md">
					<MiniCvCardSkills applicantSkills={applicantSkills} t={t} />
				</Box>
				<Divider />
				<Title order={6} px="md" fw="bold">
					{t('languages')}
				</Title>
				<Box px="md">
					<MiniCvCardLanguages
						applicantLanguages={applicantLanguages}
						t={t}
					/>
				</Box>
				<Divider />
				<Title order={6} px="md" fw="bold">
					{t('profile_video')}
				</Title>
				<Box px="md" maw={{base: '100%', xs: '463px'}}>
					<JbVideo
						t={t}
						label={'applicant profile video'}
						url={applicantProfileVideo}
						maxHeight="214px"
					/>
				</Box>
				{!hidePersonalityAssessment && (
					<>
						<Divider />
						<Title order={6} px="md" fw="bold">
							{t('personality_assessment')}
						</Title>
						<Box px="md">
							<MiniPersonalityAssessmentInviteCard />
						</Box>
					</>
				)}
			</Stack>
		</Card>
	);
};

export default MiniCvCard;
