import {useEffect, useState} from 'react';
import * as TablerIcons from '@tabler/icons-react';
import {IconProps} from '@tabler/icons-react';
import {useLocale} from 'next-intl';
import {IKbOption} from '@bloovo/web-core/ui';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {
	ILookupPayload,
	LOOKUP_LINKS,
	ILookupPayloadDocs
} from '@bloovo/web-core/inputs';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {DEFAULT_BENEFIT_ICON} from '@jobs/_lib/constants/constants';

/**
 * Custom hook to fetch and format benefit options for a job submission form.
 * It retrieves a list of benefits from an API, maps them to a format suitable for UI components,
 * and includes an icon for each benefit.
 *
 * @returns An object containing:
 *  - `options`: An array of `IJbOption` representing the benefit options.
 *  - `error`: An `Error` object if an error occurred during data fetching, otherwise `null`.
 */
export const useBenefitOptions = (): {
	options: IKbOption[];
	error: Error | null;
} => {
	const [options, setOptions] = useState<IKbOption[]>([]);
	const lang = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const {data, error} = useKbFetch<ILookupPayload>({
		url: `${LOOKUP_LINKS.BENEFITS}?type=Employer&limit=1000`
	});
	const benefitsDocs = data?.docs;

	const getIconComponent = ({icon}: {icon?: string}): React.FC<IconProps> => {
		const DefaultIcon =
			TablerIcons[DEFAULT_BENEFIT_ICON as keyof typeof TablerIcons];
		const Icon = icon && TablerIcons[icon as keyof typeof TablerIcons];

		return (Icon || DefaultIcon) as React.FC<IconProps>;
	};

	const mapBenefitDocsToOptions = ({
		benefitsDocs,
		lang
	}: {
		benefitsDocs: ILookupPayloadDocs[] | undefined;
		lang: LANGUAGES_ABBREVIATION;
	}): IKbOption[] => {
		if (!benefitsDocs?.length) {
			return [];
		}

		return benefitsDocs.map(
			({_id, translations, name, icon = DEFAULT_BENEFIT_ICON}) => {
				const IconBenefit = getIconComponent({icon});

				return {
					id: _id,
					label: translations?.[lang]?.Employer || name,
					value: _id,
					icon: (
						<IconBenefit
							stroke={2}
							size={28}
							color="var(--mantine-color-info-filled)"
						/>
					)
				};
			}
		);
	};

	useEffect(() => {
		const mappedOptions = mapBenefitDocsToOptions({benefitsDocs, lang});
		setOptions(mappedOptions);
	}, [benefitsDocs, lang]);

	return {options, error};
};
