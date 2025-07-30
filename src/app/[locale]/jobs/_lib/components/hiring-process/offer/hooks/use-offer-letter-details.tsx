import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {useLocale} from 'next-intl';
import {ReactNode, useEffect, useState} from 'react';
import {FieldValues, UseFormWatch} from 'react-hook-form';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {LANGUAGES, DEFAULT_LOGO} from '@bloovo/web-core/constants';
import {ITranslatedEntity} from '@bloovo/web-core/ui';
import {
	formatDate,
	getDataTranslation,
	formatFloatNumber
} from '@bloovo/web-core/utils';
import useCompanyData from '@users/_lib/hooks/use-company-data';

const useOfferLetterDetails = ({
	watch
}: {
	watch: UseFormWatch<FieldValues>;
}): {
	variables: Record<string, string | number | Date | ReactNode> | undefined;
	handleReplaceVariablesPlaceholders: ({
		content
	}: {
		content: string;
	}) => string;
	selectedOfferLetterContent: string | undefined;
	isGenerateButtonDisabled: boolean;
	isReplaceButtonDisabled: boolean;
} => {
	const locale = useLocale();
	const {getTranslatedCompanyName} = useCompanyData();
	const {jobPost, applicant} = useInternalStages();
	const {
		_id,
		fullName,
		currentCityOfResidence,
		currentCountryOfResidence,
		dateOfBirth,
		email,
		gender,
		highestEducation,
		sequentialId,
		maritalStatus,
		mobileNumber,
		nationality,
		workExperiences,
		yearsOfExperience,
		expectedMonthSalary
	} = applicant || {};
	const [variables, setVariables] = useState<
		Record<string, string | number | Date | ReactNode> | undefined
	>();
	const baseSalary = watch('offer_letter_base_salary') || 0;
	const selectedOfferLetterContent = watch('offer_letter');
	const offerLetterTemplate = watch('offer_letter_template');
	const isSelectedOfferLetterContentLengthValid =
		selectedOfferLetterContent?.length < 50;
	const isGenerateButtonDisabled =
		!offerLetterTemplate || isSelectedOfferLetterContentLengthValid;
	const isReplaceButtonDisabled =
		!selectedOfferLetterContent || isSelectedOfferLetterContentLengthValid;
	const jobPostJoiningDate = jobPost?.jobInformation?.joiningDate;
	const {data: employer} = useKbFetch<IEmployer>({
		url: API_LINKS.GET_REGISTRATION_VALUE
	});

	useEffect(() => {
		if (_id && jobPost?._id) {
			setVariables(fillOfferLetterVariablesData());
		}
	}, [_id, jobPost?._id, baseSalary]);

	const fillOfferLetterVariablesData = () => {
		return {
			'{{Applicant_Name}}': fullName,
			'{{Base_Salary}}': baseSalary ? baseSalary : ' - ',
			'{{Candidate_City_Of_Residence}}': getDataTranslation({
				field: currentCityOfResidence as ITranslatedEntity,
				defaultValue: currentCityOfResidence?.name || ' - ',
				locale
			}),
			'{{Candidate_Country_Of_Residence}}': getDataTranslation({
				field: currentCountryOfResidence as ITranslatedEntity,
				defaultValue: currentCountryOfResidence?.name || ' - ',
				locale
			}),
			'{{Candidate_Date_Of_Birth}}': dateOfBirth
				? formatDate({
					dateString: dateOfBirth as string,
					locale
				})
				: ' - ',
			'{{Candidate_Email}}': email,
			'{{Candidate_Gender}}': getDataTranslation({
				field: gender as ITranslatedEntity,
				defaultValue: gender?.name || ' - ',
				locale: LANGUAGES?.en?.abbreviation
			}),
			'{{Candidate_Gender_Arabic}}': getDataTranslation({
				field: gender as ITranslatedEntity,
				defaultValue: gender?.name || ' - ',
				locale: LANGUAGES?.ar?.abbreviation
			}),
			'{{Candidate_Highest_Education}}': getDataTranslation({
				field: highestEducation as ITranslatedEntity,
				defaultValue: highestEducation?.name || ' - ',
				locale
			}),
			'{{Candidate_ID_Number}}': sequentialId,
			'{{Job_Joining_Date}}': jobPostJoiningDate
				? formatDate({
					dateString: jobPostJoiningDate as string,
					locale
				})
				: ' - ',
			'{{Candidate_Marital_Status}}': getDataTranslation({
				field: maritalStatus as ITranslatedEntity,
				defaultValue: maritalStatus?.name || ' - ',
				locale
			}),
			'{{Candidate_Nationality}}': getDataTranslation({
				field: nationality as ITranslatedEntity,
				defaultValue: nationality?.name || ' - ',
				locale: LANGUAGES?.en?.abbreviation
			}),
			'{{Candidate_Nationality_Arabic}}': getDataTranslation({
				field: nationality as ITranslatedEntity,
				defaultValue: nationality?.name || ' - ',
				locale: LANGUAGES?.ar?.abbreviation
			}),
			'{{Candidate_Phone_Number}}': mobileNumber ? mobileNumber : ' - ',
			'{{Candidate_Total_Experience}}': yearsOfExperience
				? yearsOfExperience
				: ' - ',
			'{{Company_Name}}': getTranslatedCompanyName({
				companyName: employer?.translations
			}),
			'{{Date}}': formatDate({dateString: new Date(), locale}),
			'{{Job_Title}}': jobPost?.jobInformation?.jobTitle,
			'{{Expected_Monthly_Salary}}': expectedMonthSalary
				? formatFloatNumber({value: expectedMonthSalary})
				: ' - ',
			'{{Latest_Job_Title}}': workExperiences?.[0]?.jobTitle || ' - ',
			'{{Logo}}': DEFAULT_LOGO,
			'{{Yearly_Salary}}': baseSalary ? baseSalary * 12 : ' - ',
			'{{The_Country_Of_Work}}': getDataTranslation({
				field: jobPost?.jobInformation?.country as ITranslatedEntity,
				defaultValue: jobPost?.jobInformation?.country?.name || ' - ',
				locale
			}),
			'{{The_City_Of_Work}}': getDataTranslation({
				field: jobPost?.jobInformation?.city as ITranslatedEntity,
				defaultValue: jobPost?.jobInformation?.city?.name || ' - ',
				locale
			})
		};
	};

	const handleReplaceVariablesPlaceholders = ({
		content
	}: {
		content: string;
	}): string => {
		if (!variables) return content;

		return content?.replace(/{{(.*?)}}/g, (_, key) => {
			const value = variables[`{{${key}}}`];
			if (!value) return `{{${key}}}`;

			return String(value);
		});
	};

	return {
		variables,
		selectedOfferLetterContent,
		isGenerateButtonDisabled,
		isReplaceButtonDisabled,
		handleReplaceVariablesPlaceholders
	};
};

export default useOfferLetterDetails;
