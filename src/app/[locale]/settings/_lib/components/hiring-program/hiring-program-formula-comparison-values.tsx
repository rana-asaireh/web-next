import React, {memo} from 'react';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';
import {useHiringProgramFormulaComparisonValues} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-comparison-values';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {getFormulaComparisonValuesCountryDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useLocale, useTranslations} from 'next-intl';
import {useHiringProgramJobSeekerFieldsList} from '@settings/_lib/hooks/hiring-program/use-hiring-program-job-seeker-fields-list';
import {useConditionalUnregister} from '@settings/_lib/hooks/hiring-program/use-conditional-unregister';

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
	const {
		show: showComparisonValues,
		inputKey,
		schema,
		canShowComparisonValuesAndCountryDropDown,
		countryValue,
		setValue
	} = useHiringProgramFormulaComparisonValues({
		namePrefix,
		jobseekerFields,
		formulaFieldIndex
	});

	// Unregister country field when visibility changes from true to false
	// This prevents race condition during field array item deletion
	useConditionalUnregister({
		fieldName: `${namePrefix}.country`,
		show: canShowComparisonValuesAndCountryDropDown
	});

	return canShowComparisonValuesAndCountryDropDown ? (
		<Stack>
			<KbInputsRenderer
				key={`${namePrefix}-${inputKey}_country`}
				onInputChange={() => setValue(`${namePrefix}.value`, [])}
				inputSchema={{...countrySchema}}
			/>
			<KbInputsRenderer key={`${namePrefix}-${countryValue}`} inputSchema={{...schema}} />
		</Stack>
	) : showComparisonValues ? (
		<KbInputsRenderer key={`${namePrefix}-${inputKey}`} inputSchema={{...schema}} />
	) : null;
};

export default memo(HiringProgramFormulaComparisonValues);
