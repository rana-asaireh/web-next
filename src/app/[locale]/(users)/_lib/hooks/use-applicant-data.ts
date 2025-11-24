import {useState, useEffect} from 'react';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {useLocale} from 'next-intl';
import {ILanguages, ISkill} from '@jobs/_lib/models/job-doc';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {
	IApplicantContactInformation,
	IApplicantData,
	IUserProfilePictureData
} from '../models/applicant-data.interface';
import {mutate} from 'swr';
import {IJobseeker} from '../models/user.interface';
import {getStreamableFileUrl, getValidVideoUrl} from '@bloovo/web-core/utils';

export const useApplicantData = ({
	applicantId,
	jobseeker
}: {
	applicantId: string;
	jobseeker?: IJobseeker;
}): IApplicantData => {
	const locale = useLocale();
	const {deleted, email, fullName, sequentialId} = jobseeker || {};
	const {data, isLoading} = useKbFetch<{data: IApplicant} | undefined>({
		url: `${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${applicantId}`,
		shouldHitApi: !!applicantId && !deleted
	});
	const applicantData = data?.data;
	const [profilePictureData, setProfilePictureData] =
		useState<IUserProfilePictureData>();

	const [applicantProfileVideo, setApplicantProfileVideo] =
		useState<string>();
	const [profileImageOverlayData, setProfileImageOverlayData] = useState<{
		fullName: string | undefined;
		jobTitle: string | undefined;
		refId: number | undefined;
	}>();
	const [applicantContactInformation, setApplicantContactInformation] =
		useState<IApplicantContactInformation>();
	const [applicantOtherInformation, setApplicantOtherInformation] = useState<{
		lastLoginDate: string | undefined;
		createdAt: string | undefined;
	}>();
	const [applicantSkills, setApplicantSkills] = useState<{
		skills: ISkill[] | undefined;
	}>();
	const [applicantLanguages, setApplicantLanguages] = useState<{
		languages: ILanguages[] | undefined;
	}>();
	const [applicantCv, setApplicantCv] = useState<string | undefined>('');

	const fetchProfilePictureUrl = async (): Promise<void> => {
		try {
			setProfilePictureData((prevState) => ({
				...prevState,
				isLoadingPictureUrl: true
			}));
			const profilePictureId = applicantData?.profilePicture?._id;
			const url = getStreamableFileUrl({
				id: profilePictureId,
				isServerSide: true
			});
			setProfilePictureData((prevState) => ({
				...prevState,
				isLoadingPictureUrl: false,
				pictureUrl: url
			}));
		} catch {
			setProfilePictureData((prevState) => ({
				...prevState,
				isLoadingPictureUrl: false
			}));

			return;
		}
	};
	const initialData = async (): Promise<void> => {
		if (applicantData?.profilePicture) {
			fetchProfilePictureUrl();
		} else {
			setProfilePictureData((prevState) => ({
				...prevState,
				isLoadingPictureUrl: false
			}));
		}
		setProfilePictureData((prevState) => ({
			...prevState,
			gender: applicantData?.gender?.name,
			isLoadingData: isLoading
		}));
		const [firstExperience] = applicantData?.workExperiences || [];
		setProfileImageOverlayData({
			fullName: applicantData?.fullName || fullName,
			jobTitle: firstExperience?.jobTitle,
			refId: applicantData?.sequentialId || sequentialId
		});

		const profileVideo = applicantData?.profileVideo;
		if (profileVideo?._id) {
			const url = await getValidVideoUrl({
				videoId: profileVideo?._id
			});
			setApplicantProfileVideo(url);
		}

		const socialLinks = applicantData?.socialLinks;
		setApplicantContactInformation({
			email: applicantData?.email || email,
			mobileNumber: applicantData?.mobileNumber,
			socialLinks: socialLinks
		});
		setApplicantOtherInformation({
			lastLoginDate: applicantData?.lastLoginDate,
			createdAt: applicantData?.createdAt
		});
		setApplicantSkills({
			skills: applicantData?.skills
		});
		setApplicantLanguages({
			languages: applicantData?.languages
		});
		setApplicantCv(applicantData?.cv?._id);
	};

	const revalidateApplicantData = ({applicantId}: {applicantId?: string}) => {
		mutate(`${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${applicantId}`);
	};

	useEffect(() => {
		initialData();
	}, [applicantData, locale]);
	//TODO::as discussed with Ihab if need more param later pls pass all candidate object instead

	return {
		profilePictureData,
		profileImageOverlayData,
		applicantContactInformation,
		applicantOtherInformation,
		applicantSkills,
		applicantLanguages,
		applicantCv,
		applicantProfileVideo,
		applicantData: data,
		revalidateApplicantData
	};
};
