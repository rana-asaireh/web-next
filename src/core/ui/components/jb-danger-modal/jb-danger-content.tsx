import React from 'react';
import {useTranslations} from 'next-intl';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {IJbDangerModal} from '@core/ui/components/jb-danger-modal/models/jb-danger-modal.interface';

const JbAlertContent: React.FC<IJbDangerModal> = ({
	title,
	body
}): React.ReactNode => {
	const t = useTranslations('core');

	const content = !body ? (
		<Stack align="center" gap="xs">
			<Text c={LAYOUT_COLORS.SUB_HEADING}>
				{t('are_you_sure_you_want_to_delete_this')}
			</Text>
		</Stack>
	) : (
		<>{body}</>
	);

	return (
		<>
			<Text fw="bold" size="xl">
				{title || t('delete')}
			</Text>
			{content}
		</>
	);
};

export default JbAlertContent;
