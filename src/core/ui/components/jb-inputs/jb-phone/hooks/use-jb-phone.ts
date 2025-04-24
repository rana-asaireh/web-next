import {
	defaultCountries,
	parseCountry,
	buildCountryData,
	CountryData
} from 'react-international-phone';
import {arabicCountryList} from '@/core/constants/arabic-country-list';
import {IJbPhoneInput} from '@core/ui/components/jb-inputs/jb-phone/models/jb-phone-input.interface';
import classes from '@core/ui/components/jb-inputs/jb-phone/styles/jb-phone.module.css';
import {useLocale} from 'next-intl';
import {LANGUAGES} from '@/core/constants/general';

export const useJbPhone = ({
	schema,
	onChange
}: {
	schema: IJbPhoneInput;

	onChange?: React.Dispatch<React.SetStateAction<{value: string}>>;
}): {
	countries: CountryData[];
	countrySelectorClassName: string;
	phoneInputClassName: string;
	handleJbNumberChange: (event: string) => void;
} => {
	const locale = useLocale();
	const shouldShowError = schema.error;
	const countrySelectorClassName = shouldShowError
		? classes.customPhoneFlagError
		: '';
	const phoneInputClassName = shouldShowError
		? classes.customPhoneInputError
		: '';
	const handleJbNumberChange = (event: string) => {
		if (onChange) {
			onChange({value: event});
		}
	};
	const getArabicCountries = (): CountryData[] => {
		return defaultCountries.map((country) => {
			const parsedCountry = parseCountry(country);
			parsedCountry.name =
				arabicCountryList[parsedCountry?.iso2?.toUpperCase()] ||
				parsedCountry.name;

			return buildCountryData(parsedCountry);
		});
	};

	const countries =
		locale == LANGUAGES?.en?.abbreviation
			? defaultCountries
			: getArabicCountries();

	return {
		countries,
		countrySelectorClassName,
		phoneInputClassName,
		handleJbNumberChange
	};
};
