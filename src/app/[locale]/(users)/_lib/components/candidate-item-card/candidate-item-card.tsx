'use client';

import {ReactNode} from 'react';
import {Divider, Flex, getGradient, Grid, Group, Stack, useMantineTheme} from '@mantine/core';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import CandidateSkills from '@users/_lib/components/candidate-item-card/candidate-skills/candidate-skills';
import CandidateGradientCard from '@users/_lib/components/candidate-item-card/candidate-gradient-card/candidate-gradient-card';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';
import UserPicture from '@users/_lib/components/user-info/user-picture';
import UserInfo from '@users/_lib/components/user-info/user-info';

const CandidateItemCard = ({candidate}: {candidate?: IGraduateCandidate}): ReactNode => {
	const locale = useLocale();
	const theme = useMantineTheme();
	const t = useTranslations('candidate_item');
	const {skills, profile_picture: profilePicture, highest_education: highestEducation, nationality} = candidate || {};
	const highestEducationTranslated = getFieldTranslation({
		field: highestEducation,
		locale,
		translationKey: 'job_post'
	});
	const nationalityTranslated = getFieldTranslation({
		field: nationality,
		locale,
		translationKey: 'job_post'
	});
	const dividerGradient = getGradient({deg: 180, from: 'primary.1', to: 'rgba(0,0,0,0)'}, theme);

	return (
		<Grid mt="md">
			<Grid.Col span={{lg: 5}} pe="md">
				<Flex align="flex-start" gap="md" wrap={{base: 'wrap', lg: 'nowrap'}}>
					<UserPicture profilePicture={profilePicture} />
					<UserInfo candidate={candidate} />
				</Flex>
			</Grid.Col>
			<Grid.Col span={{lg: 4}}>
				<Group align="stretch" gap="lg" h="100%">
					<Divider visibleFrom="lg" w={1.3} bg={dividerGradient} />
					<Stack flex={1} gap="sm">
						{[
							{label: t('highest_education'), value: highestEducationTranslated},
							{label: t('nationality'), value: nationalityTranslated}
						].map(({label, value}) => (
							<CandidateGradientCard key={label} label={label} value={value} />
						))}
					</Stack>
					<Divider visibleFrom="lg" w={1.3} bg={dividerGradient} />
				</Group>
			</Grid.Col>
			<Grid.Col span={{lg: 3}} ps="md">
				<CandidateSkills skills={skills} />
			</Grid.Col>
		</Grid>
	);
};

export default CandidateItemCard;
