import React from 'react';
import {Text} from '@mantine/core';
import {formatDate} from '@core/utils/time';
import {useLocale, useTranslations} from 'next-intl';

export const JobsAwaitChangesMessage = ({
	updatedAt,
	color,
	size
}: {
	updatedAt?: string;
	color?: string;
	size?: string;
}): React.ReactNode => {
	const locale = useLocale();
	const t = useTranslations('jobs');

	return (
		<>
			<Text size={size} c={color}>
				{t('awaiting_changes')}:
			</Text>
			<Text size={size} c={color}>
				{formatDate({
					dateString: updatedAt || '',
					locale
				})}
			</Text>
		</>
	);
};

export default JobsAwaitChangesMessage;
