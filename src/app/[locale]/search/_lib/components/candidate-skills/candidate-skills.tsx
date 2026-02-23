'use client';

import {Group, Stack, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import React, {ReactNode} from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ITranslatedEntity, KbButton, KbNoResult, KbProgress, Level} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {ISkill} from '@jobs/_lib/models/job-doc';
import CandidateSkillsModal from '@search/_lib/components/candidate-skills/candidate-skills-modal';
import {useDisclosure} from '@mantine/hooks';
import {IconAdjustmentsHorizontal} from '@tabler/icons-react';

const CandidateSkills = ({skills}: {skills?: ISkill[]}): ReactNode => {
	const t = useTranslations('search');
	const locale = useLocale();
	const [isSkillsModalOpened, {open: openSkillsModal, close: closeSkillsModal}] = useDisclosure(false);

	return (
		<>
			{!!skills?.length ? (
				<Stack gap="sm">
					<Text size="sm" fw="bold" c={LAYOUT_COLORS.HEADING}>
						{t('skills')}
					</Text>
					{skills.slice(0, 3).map(({level, skill}) => {
						const label = getFieldTranslation({
							field: skill as ITranslatedEntity,
							locale,
							translationKey: 'job_post'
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
								onClick={openSkillsModal}
							/>
						</Group>
					)}
				</Stack>
			) : (
				<Stack h="100%">
					<KbNoResult
						labelSchema={{c: 'misc.2', size: 'sm'}}
						icon={<IconAdjustmentsHorizontal color="var(--mantine-color-primary-5)" />}
						label={t('no_skills_available')}
					/>
				</Stack>
			)}
			<CandidateSkillsModal opened={isSkillsModalOpened} skills={skills} onClose={closeSkillsModal} />
		</>
	);
};
export default CandidateSkills;
