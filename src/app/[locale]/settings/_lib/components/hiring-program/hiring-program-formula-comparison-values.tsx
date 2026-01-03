import React, {memo} from 'react';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';
import {useHiringProgramFormulaComparisonValues} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-comparison-values';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {getFormulaComparisonValuesCountryDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useLocale, useTranslations} from 'next-intl';
import {useHiringProgramJobSeekerFieldsList} from '@settings/_lib/hooks/hiring-program/use-hiring-program-job-seeker-fields-list';

const HiringProgramFormulaComparisonValues = ({
	namePrefix,
	formulaFieldIndex
}: {
	namePrefix: MatchingFormulaItemPath;
	formulaFieldIndex: number;
}): React.ReactElement | null => {
	const locale = useLocale();
	const t = useTranslations('hiring_program');
	const {jobseekerFields} = useHiringProgramJobSeekerFieldsList();
	const countrySchema = getFormulaComparisonValuesCountryDropdownSchema({t, locale, namePrefix, jobseekerFields});
	const {show, inputKey, schema, showCountryDropdown, countryValue} = useHiringProgramFormulaComparisonValues({
		namePrefix,
		jobseekerFields,
		formulaFieldIndex
	});

	return showCountryDropdown ? (
		<Stack>
			<KbInputsRenderer key={`${namePrefix}-${inputKey}_country`} inputSchema={{...countrySchema}} />
			<KbInputsRenderer key={`${namePrefix}-${countryValue}`} inputSchema={{...schema}} />
		</Stack>
	) : show ? (
		<Stack>
			<KbInputsRenderer key={`${namePrefix}-${inputKey}`} inputSchema={{...schema}} />
		</Stack>
	) : null;
};

export default memo(HiringProgramFormulaComparisonValues);
