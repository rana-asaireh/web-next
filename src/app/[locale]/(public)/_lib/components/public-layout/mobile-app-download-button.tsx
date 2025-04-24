'use client';

import {Flex, Text, ThemeIcon} from '@mantine/core';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {useLocale, useTranslations} from 'next-intl';
import useMobileAppLink from './hooks/use-mobile-app-link';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {IconArrowUpLeft, IconArrowUpRight} from '@tabler/icons-react';
import {LANGUAGES} from '@/core/constants/general';

const MobileAppDownloadButton = (): React.ReactNode => {
	const t = useTranslations('jobseeker');

	const getAppLinkSchema: IJbButton = {
		fullWidth: false,
		radius: 'xl',
		size: 'lg',
		height: 50,
		children: (
			<Text px="lg" fz="xl" fw="bold">
				{t('get_the_app')}
			</Text>
		)
	};
	const {getAppLink} = useMobileAppLink();
	const locale = useLocale();
	const IconComponent =
		locale == LANGUAGES.ar.abbreviation
			? IconArrowUpLeft
			: IconArrowUpRight;

	return (
		<Flex align="center">
			<JbButton schema={getAppLinkSchema} onClick={getAppLink}></JbButton>
			<ThemeIcon
				size="50px"
				radius="xl"
				variant="outline"
				c={LAYOUT_COLORS.INFO_HEADING}
				onClick={getAppLink}
				className="cursor-pointer"
			>
				<IconComponent />
			</ThemeIcon>
		</Flex>
	);
};

export default MobileAppDownloadButton;
