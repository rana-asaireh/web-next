import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@bloovo/web-core/models';
import {ITranslatedEntity} from '@bloovo/web-core/ui';
import {
	getUserAge,
	isNullable,
	getDataTranslation,
	formatFloatNumber
} from '@bloovo/web-core/utils';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';

import {
	IFormattedApplicantProfile,
	IFormattedCertificates,
	IFormattedEducationInformation,
	IFormattedLanguage,
	IFormattedOtherExperience,
	IFormattedPersonalInformation,
	IFormattedProfessionalInformation,
	IFormattedProjects,
	IFormattedSkill,
	IFormattedWorkExperience
} from '@users/_lib/models/jobseeker.interface';
import {getUserCurrency} from '@users/_lib/utils/applicant';

export const getPersonalInformationSchema = ({
	personalInformation,
	t
}: {
	personalInformation: {
		fullName: string;
		highestEducation: string;
		nationality: string;
		maritalStatus: string;
		gender: string;
		cityOfResidence: string;
		countryOfResidence: string;
		email: string;
		mobileNumber: string;
		drivingLicence: boolean;
		dateOfBirth: string;
		issuingCountry: string;
		visaStatus: string;
	};
	t: ITranslateFunction;
}): {
	label: string;
	value: string;
}[] => [
	{label: 'nationality', value: personalInformation?.nationality},
	{label: 'marital_status', value: personalInformation?.maritalStatus},
	{
		label: 'highest_education',
		value: personalInformation?.highestEducation
	},
	{
		label: 'age',
		value: `${getUserAge({birthDate: personalInformation?.dateOfBirth}) || '-'}`
	},
	{label: 'gender', value: personalInformation?.gender},
	{label: 'visa_status', value: personalInformation?.visaStatus},
	{
		label: 'driving_licence',
		value: personalInformation?.drivingLicence ? t('yes') : t('no')
	},
	...(personalInformation?.drivingLicence
		? [
			{
				label: 'issued_place',
				value: personalInformation?.issuingCountry
			}
		]
		: []),
	{label: 'city', value: personalInformation?.cityOfResidence},
	{label: 'country', value: personalInformation?.countryOfResidence}
];

export const getProfessionalInformationSchema = ({
	professionalInformation,
	t
}: {
	professionalInformation: IFormattedProfessionalInformation;
	t: ITranslateFunction;
}): {
	label: string;
	value: string;
}[] => [
	{
		label: 'sector_experience',
		value: professionalInformation?.sectorExperience
	},
	{label: 'functional_area', value: professionalInformation?.functionalArea},
	{
		label: 'years_of_experience',
		value: !isNullable({
			value: professionalInformation?.yearsOfExperience
		})
			? t('year', {
				count:
						professionalInformation?.yearsOfExperience?.toString() ||
						0
			})
			: '-'
	},
	{
		label: 'experience_level',
		value: professionalInformation?.experienceLevel
	},
	{
		label: 'preferred_currency',
		value: professionalInformation?.preferredCurrency
	},
	{
		label: 'expected_monthly_salary',
		value: !isNullable({
			value: professionalInformation?.expectedMonthSalary
		})
			? professionalInformation?.expectedMonthSalary?.toString()
			: '-'
	}
];

const formatEducationInformation = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedEducationInformation[] => {
	return (
		applicant?.educationInformation?.map((education) => ({
			university: getDataTranslation({
				field: education?.universityOrSchool,
				defaultValue: education?.universityOrSchool?.name || ' - ',
				locale
			}),
			fieldOfStudy: getDataTranslation({
				field: education?.fieldOfStudy,
				defaultValue: education?.fieldOfStudy?.name || ' - ',
				locale
			}),
			educationalQualification: getDataTranslation({
				field: education?.educationalQualification,
				defaultValue:
					education?.educationalQualification?.name || ' - ',
				locale
			}),
			country:
				education?.country &&
				getDataTranslation({
					field: education?.country,
					defaultValue: education?.country?.name || '',
					locale
				}),
			city:
				education?.city &&
				getDataTranslation({
					field: education?.city,
					defaultValue: education?.city?.name || '',
					locale
				}),
			startDate: education?.startDate,
			endDate: education?.endDate,
			gradingSystem: education?.gradingSystem || ' - ',
			grade: education?.grade || ' - ',
			id: education?._id,
			currentlyStudying: education?.currentlyStudying,
			isHighSchool:
				education?.educationalQualification?.name === 'High School'
		})) || []
	);
};

const formatProfessionalInformation = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedProfessionalInformation => {
	const monthlySalaryCurrency = getUserCurrency({
		locale,
		currency: applicant?.currency || applicant?.defaultCurrency
	});

	return {
		sectorExperience: getDataTranslation({
			field: applicant?.sectorExperience,
			defaultValue: applicant?.sectorExperience?.name || ' - ',
			locale
		}),
		functionalArea: getDataTranslation({
			field: applicant?.functionalArea,
			defaultValue: applicant?.functionalArea?.name || ' - ',
			locale
		}),
		experienceLevel: getDataTranslation({
			field: applicant?.experienceLevel,
			defaultValue: applicant?.experienceLevel?.name || ' - ',
			locale
		}),
		preferredCurrency: monthlySalaryCurrency,
		expectedMonthSalary: applicant?.expectedMonthSalary
			? `${formatFloatNumber({value: applicant.expectedMonthSalary})} ${monthlySalaryCurrency}`
			: '-',
		yearsOfExperience: applicant?.yearsOfExperience
	};
};

const formatPersonalInformation = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedPersonalInformation => {
	return {
		fullName: applicant?.fullName,
		nationality: getDataTranslation({
			field: applicant?.nationality,
			defaultValue: applicant?.nationality?.name || ' - ',
			locale
		}),
		highestEducation: getDataTranslation({
			field: applicant?.highestEducation,
			defaultValue: applicant?.highestEducation?.name || ' - ',
			locale
		}),
		maritalStatus: getDataTranslation({
			field: applicant?.maritalStatus,
			defaultValue: applicant?.maritalStatus?.name || ' - ',
			locale
		}),
		gender: getDataTranslation({
			field: applicant?.gender,
			defaultValue: applicant?.gender?.name || ' - ',
			locale
		}),
		cityOfResidence: getDataTranslation({
			field: applicant?.currentCityOfResidence,
			defaultValue: applicant?.currentCityOfResidence?.name || ' - ',
			locale
		}),
		countryOfResidence: getDataTranslation({
			field: applicant?.currentCountryOfResidence,
			defaultValue: applicant?.currentCountryOfResidence?.name || ' - ',
			locale
		}),
		email: applicant?.email || ' - ',
		mobileNumber: applicant?.mobileNumber || ' - ',
		drivingLicence: applicant?.drivingLicence,
		dateOfBirth: applicant?.dateOfBirth,
		visaStatus: getDataTranslation({
			field: applicant?.visaStatus,
			defaultValue: applicant?.visaStatus?.name || ' - ',
			locale
		}),
		issuingCountry: getDataTranslation({
			field: applicant?.issuingCountry,
			defaultValue: applicant?.issuingCountry?.name || ' - ',
			locale
		})
	};
};

const formatWorkExperience = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedWorkExperience[] => {
	return (
		applicant?.workExperiences?.map((work) => ({
			id: work?._id,
			company: work?.company || ' - ',
			jobTitle: work.jobTitle || ' - ',
			sector: getDataTranslation({
				field: work?.sector,
				defaultValue: work?.sector?.name || ' - ',
				locale
			}),
			functionalArea: getDataTranslation({
				field: work?.functionalArea,
				defaultValue: work?.functionalArea?.name || ' - ',
				locale
			}),
			city:
				work?.city &&
				getDataTranslation({
					field: work?.city,
					defaultValue: work?.city?.name,
					locale
				}),
			country:
				work?.country &&
				getDataTranslation({
					field: work?.country,
					defaultValue: work?.country?.name,
					locale
				}),
			startDate: work.startDate,
			endDate: work.endDate,
			rolesAndResponsibilities: work?.rolesAndResponsibilities,
			currentlyWorking: work?.currentlyWorking
		})) || []
	);
};

const formatSkills = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedSkill[] => {
	return (
		applicant?.skills?.map((skill) => ({
			name: getDataTranslation({
				field: skill?.skill as ITranslatedEntity,
				defaultValue:
					(skill?.skill as ITranslatedEntity)?.name || ' - ',
				locale
			}),
			level: skill?.level || ' - '
		})) || []
	);
};

const formatLanguages = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedLanguage[] => {
	return (
		applicant?.languages?.map((language) => ({
			name: getDataTranslation({
				field: language?.language as ITranslatedEntity,
				defaultValue:
					(language?.language as ITranslatedEntity)?.name || ' - ',
				locale
			}),
			level: language?.level || ' - '
		})) || []
	);
};

const formatCertificates = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedCertificates[] => {
	return (
		applicant?.certificates?.map((certificate) => ({
			_id: certificate?._id,
			courseTitle: certificate?.courseTitle,
			city:
				certificate?.city &&
				getDataTranslation({
					field: certificate?.city,
					defaultValue: certificate?.city?.name,
					locale
				}),
			country:
				certificate?.country &&
				getDataTranslation({
					field: certificate?.country,
					defaultValue: certificate?.country?.name,
					locale
				}),
			universityOrSchool: getDataTranslation({
				field: certificate?.universityOrSchool,
				defaultValue: certificate?.universityOrSchool?.name || ' - ',
				locale
			}),

			startDate: certificate.startDate,
			endDate: certificate.endDate,
			certificate: certificate.certificate
		})) || []
	);
};

const formatOtherExperiences = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedOtherExperience[] => {
	return (
		applicant?.otherExperiences?.map((otherExperience) => ({
			_id: otherExperience?._id,
			city:
				otherExperience?.city &&
				getDataTranslation({
					field: otherExperience?.city,
					defaultValue: otherExperience?.city?.name,
					locale
				}),
			country:
				otherExperience?.country &&
				getDataTranslation({
					field: otherExperience?.country,
					defaultValue: otherExperience?.country?.name,
					locale
				}),
			startDate: otherExperience.startDate,
			endDate: otherExperience.endDate,
			instituteName: otherExperience.instituteName,
			title: otherExperience.title
		})) || []
	);
};

const formatProjects = ({
	applicant
}: {
	applicant: IApplicant;
}): IFormattedProjects[] => {
	return (
		applicant?.projects?.map((project) => ({
			_id: project?._id,
			title: project?.title,
			description: project?.description
		})) || []
	);
};

export const formatJobseekerProfile = ({
	applicant,
	locale
}: {
	applicant: IApplicant;
	locale: LanguagesAbbreviations;
}): IFormattedApplicantProfile => {
	const educationInformation = formatEducationInformation({
		applicant,
		locale
	});
	const professionalInformation = formatProfessionalInformation({
		applicant,
		locale
	});
	const personalInformation = formatPersonalInformation({applicant, locale});
	const workExperience = formatWorkExperience({applicant, locale});
	const skills = formatSkills({applicant, locale});
	const languages = formatLanguages({applicant, locale});
	const projects = formatProjects({applicant});
	const otherExperiences = formatOtherExperiences({applicant, locale});
	const certificates = formatCertificates({applicant, locale});

	return {
		educationInformation,
		professionalInformation,
		personalInformation,
		workExperience,
		skills,
		projects,
		otherExperiences,
		certificates,
		languages
	};
};
