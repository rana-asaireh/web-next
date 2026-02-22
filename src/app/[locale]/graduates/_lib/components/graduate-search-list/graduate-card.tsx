'use client';

import {ReactNode} from 'react';
import {Divider, Flex, getGradient, Grid, Group, Stack, useMantineTheme} from '@mantine/core';
import UserPicture from '@graduates/_lib/components/graduate-search-list/graduate-user-picture';
import GraduateUserInfo from '@graduates/_lib/components/graduate-search-list/graduate-user-info';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import CandidateSkills from '@search/_lib/components/candidate-skills/candidate-skills';
import GraduateGradientCard from '@graduates/_lib/components/graduate-search-list/graduate-gradient-card';
import GraduateCardActions from '@graduates/_lib/components/graduate-search-list/graduate-card-actions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const GraduateCard = ({candidate}: {candidate?: IGraduateCandidate}): ReactNode => {
	const locale = useLocale();
	const theme = useMantineTheme();
	const t = useTranslations('graduate_search');
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const canAdminPerformAction = isAllowedUserTypeToPerformAction({userTypes: [USER_TYPE.ADMIN]});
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
		<KbListPrimaryCard headerChildren={canAdminPerformAction && <GraduateCardActions />}>
			<Grid mt="md">
				<Grid.Col span={{lg: 5}}>
					<Flex align="flex-start" gap="md" wrap={{base: 'wrap', lg: 'nowrap'}}>
						<UserPicture profilePicture={profilePicture} />
						<GraduateUserInfo candidate={candidate} />
					</Flex>
				</Grid.Col>
				<Grid.Col span={{lg: 4}}>
					<Group align="stretch" gap="md" h="100%">
						<Divider visibleFrom="lg" w={1.3} bg={dividerGradient} />
						<Stack flex={1} gap="sm">
							{[
								{label: t('highest_education'), value: highestEducationTranslated},
								{label: t('nationality'), value: nationalityTranslated}
							].map(({label, value}) => (
								<GraduateGradientCard key={label} label={label} value={value} />
							))}
						</Stack>
						<Divider visibleFrom="lg" w={1.3} bg={dividerGradient} />
					</Group>
				</Grid.Col>
				<Grid.Col span={{lg: 3}}>
					<CandidateSkills skills={skills} />
				</Grid.Col>
			</Grid>
		</KbListPrimaryCard>
	);
};

export default GraduateCard;
