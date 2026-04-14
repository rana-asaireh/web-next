'use client';

import {Stack} from '@mantine/core';
import {useLocale} from 'next-intl';
import React, {ReactNode} from 'react';
import {ITranslatedEntity, KbProgress, Level} from '@bloovo/web-core/ui';
import {ISkill} from '@jobs/_lib/models/job-doc';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ITranslateFunction} from '@bloovo/web-core/models';

const CandidateSkillsModal = ({
	skills,
	onClose,
	opened,
	t
}: {
	skills?: ISkill[];
	opened: boolean;
	onClose: () => void;
	t: ITranslateFunction;
}): ReactNode => {
	const locale = useLocale();

	return (
		<KbModal
			opened={opened}
			onCloseModal={onClose}
			modalSchema={{
				title: t('skills'),
				type: 'info',
				size: 'sm',
				closeIcon: true
			}}
		>
			<Stack>
				{skills?.map(({level, skill}) => {
					const label = getFieldTranslation({
						field: skill as ITranslatedEntity,
						locale,
						translationKey: 'job_seeker'
					});

					return <KbProgress key={label} level={level as Level} label={label} />;
				})}
			</Stack>
		</KbModal>
	);
};
export default CandidateSkillsModal;
