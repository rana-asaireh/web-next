'use client';

import {Group, Stack, Text} from '@mantine/core';
import {useLocale} from 'next-intl';
import React, {ReactNode} from 'react';
import {ITranslatedEntity, KbButton, KbNoResult, KbProgress, Level} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {ISkill} from '@jobs/_lib/models/job-doc';
import CandidateSkillsModal from '@users/_lib/components/candidate-item-card/candidate-skills/candidate-skills-modal';
import {useDisclosure} from '@mantine/hooks';
import {IconAdjustmentsHorizontal} from '@tabler/icons-react';
import {ITranslateFunction} from '@bloovo/web-core/models';

const CandidateSkills = ({skills, t}: {skills?: ISkill[]; t: ITranslateFunction}): ReactNode => {
	const locale = useLocale();
	const [isSkillsModalOpened, {open: openSkillsModal, close: closeSkillsModal}] = useDisclosure(false);

	return (
		<>
			{!!skills?.length ? (
				<Stack>
					<Text fw="bold">{t('skills')}</Text>
					{skills.slice(0, 3).map(({level, skill}) => {
						const label = getFieldTranslation({
							field: skill as ITranslatedEntity,
							locale,
							translationKey: 'job_seeker'
						});

						return <KbProgress key={label} level={level as Level} label={label} />;
					})}
					{skills.length > 3 && (
						<Group justify="flex-end">
							<KbButton
								schema={{
									label: t('more_skills'),
									fullWidth: false,
									variant: 'light'
								}}
								onClick={(e) => {
									e.preventDefault();
									e.stopPropagation();
									openSkillsModal();
								}}
							/>
						</Group>
					)}
				</Stack>
			) : (
				<Stack h="100%">
					<KbNoResult
						labelSchema={{size: 'sm'}}
						icon={<IconAdjustmentsHorizontal color="var(--mantine-color-primary-5)" size={48} />}
						label={t('no_skills_available')}
					/>
				</Stack>
			)}
			<CandidateSkillsModal opened={isSkillsModalOpened} skills={skills} onClose={closeSkillsModal} t={t} />
		</>
	);
};
export default CandidateSkills;
