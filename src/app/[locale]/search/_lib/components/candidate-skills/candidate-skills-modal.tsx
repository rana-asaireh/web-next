'use client';

import {Stack} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import React, {ReactNode} from 'react';
import {ITranslatedEntity, KbModal, KbProgress, Level} from '@bloovo/web-core/ui';
import {ISkill} from '@jobs/_lib/models/job-doc';
import {getFieldTranslation} from '@bloovo/web-core/utils';

const CandidateSkillsModal = ({
	skills,
	onClose,
	opened
}: {
	skills?: ISkill[];
	opened: boolean;
	onClose: () => void;
}): ReactNode => {
	const t = useTranslations('search');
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
			allowedUserTypes={[]}
		>
			<Stack>
				{skills?.map(({level, skill}) => {
					const label = getFieldTranslation({
						field: skill as ITranslatedEntity,
						locale,
						translationKey: 'job_post'
					});

					return <KbProgress key={label} level={level as Level} label={label} />;
				})}
			</Stack>
		</KbModal>
	);
};
export default CandidateSkillsModal;
