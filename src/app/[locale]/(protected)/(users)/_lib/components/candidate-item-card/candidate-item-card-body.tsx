'use client';

import {ReactNode} from 'react';
import {Divider, Flex, getGradient, Grid, Group, Stack, useMantineTheme} from '@mantine/core';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import CandidateSkills from '@users/_lib/components/candidate-item-card/candidate-skills/candidate-skills';
import CandidateGradientCard from '@users/_lib/components/candidate-item-card/candidate-gradient-card/candidate-gradient-card';
import UserPicture from '@users/_lib/components/user-info/user-picture';
import UserInfo from '@users/_lib/components/user-info/user-info';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {ICandidateItem} from '@users/_lib/models/user.interface';
import CandidateGradientCurrencySalaryCard from '@users/_lib/components/candidate-item-card/candidate-gradient-card/candidate-gradient-currency-salary-card';

const CandidateItemCardBody = ({candidate, t}: {candidate?: ICandidateItem; t: ITranslateFunction}): ReactNode => {
	const locale = useLocale();
	const theme = useMantineTheme();
	const {
		years_of_experience: yearsOfExperience,
		skills,
		profile_picture: profilePicture,
		highest_education: highestEducation,
		expected_monthly_salary: expectedMonthlySalary,
		expected_monthly_salary_to_sys_currency: expectedMonthlySalaryToSysCurrency,
		preferred_currency: preferredCurrency,
		nationality
	} = candidate || {};
	const translatedHighestEducation = getFieldTranslation({
		field: highestEducation,
		locale,
		translationKey: 'job_seeker'
	});
	const translatedNationality = getFieldTranslation({
		field: nationality,
		locale,
		translationKey: 'job_seeker'
	});
	const dividerGradient = getGradient({deg: 180, from: 'primary.1', to: 'rgba(0,0,0,0)'}, theme);

	return (
		<Grid mt="md">
			<Grid.Col span={{lg: 4.9}} pe="md">
				<Flex align="flex-start" gap="md" wrap={{base: 'wrap', lg: 'nowrap'}}>
					<UserPicture profilePicture={profilePicture} />
					<UserInfo candidate={candidate} t={t} />
				</Flex>
			</Grid.Col>
			<Grid.Col span={{lg: 4.1}}>
				<Group align="stretch" gap="lg" h="100%">
					<Divider visibleFrom="lg" w={1.3} bg={dividerGradient} />
					<Stack flex={1} gap="sm">
						{[
							{label: t('highest_education'), value: translatedHighestEducation},
							{label: t('years_of_experience'), value: yearsOfExperience}
						].map(({label, value}) => (
							<CandidateGradientCard key={label} label={label} value={value} />
						))}
						<CandidateGradientCurrencySalaryCard
							candidateCurrencySalary={{
								expectedMonthlySalary,
								expectedMonthlySalaryToSysCurrency,
								preferredCurrency
							}}
							label={t('salary_expectations')}
						/>
						<CandidateGradientCard label={t('nationality')} value={translatedNationality} />
					</Stack>
					<Divider visibleFrom="lg" w={1.3} bg={dividerGradient} />
				</Group>
			</Grid.Col>
			<Grid.Col span={{lg: 3}} ps="md">
				<CandidateSkills skills={skills} t={t} />
			</Grid.Col>
		</Grid>
	);
};

export default CandidateItemCardBody;
