import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

import {
	ILocalizedCompanyInfoInterface,
	ILocalizedCompanyDataInterface
} from '@users/_lib/models/employer-profile.interface';

import {useLocale} from 'next-intl';

const useCompanyData = (): {
	getTranslatedCompanyName: ({
		companyName
	}: {
		companyName?: ILocalizedCompanyInfoInterface;
	}) => string;
	generateTranslatedCompanyData: ({
		companyData
	}: ILocalizedCompanyDataInterface) => ILocalizedCompanyInfoInterface;
} => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const getTranslatedCompanyName = ({
		companyName
	}: {
		companyName?: ILocalizedCompanyInfoInterface;
	}): string => {
		return (
			(companyName?.[locale] || companyName?.EN)?.companyName?.trim() ||
			''
		);
	};
	const generateTranslatedCompanyData = ({
		companyData
	}: ILocalizedCompanyDataInterface): ILocalizedCompanyInfoInterface => {
		const {companyNameAr, companyNameEn, aboutCompanyAr, aboutCompanyEn} =
			companyData || {};

		return {
			AR: {
				companyName: companyNameAr,
				aboutCompany: aboutCompanyAr
			},
			EN: {
				companyName: companyNameEn,
				aboutCompany: aboutCompanyEn
			}
		};
	};

	return {
		getTranslatedCompanyName,
		generateTranslatedCompanyData
	};
};

export default useCompanyData;
