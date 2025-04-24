import React from 'react';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getFullYear} from '@/core/utils/time';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const JbCopyRight: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<Text c={LAYOUT_COLORS.SUB_HEADING} fz="xl">
			{t('copy_right', {value: getFullYear()})}
		</Text>
	);
};

export default JbCopyRight;
