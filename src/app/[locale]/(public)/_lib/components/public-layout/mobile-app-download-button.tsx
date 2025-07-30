'use client';

import {Flex, Text, ThemeIcon} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import useMobileAppLink from './hooks/use-mobile-app-link';
import {IconArrowUpLeft, IconArrowUpRight} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {LANGUAGES} from '@bloovo/web-core/constants';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';

const MobileAppDownloadButton = (): React.ReactNode => {
	const t = useTranslations('jobseeker');

	const getAppLinkSchema: IKbButton = {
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
			<KbButton schema={getAppLinkSchema} onClick={getAppLink}></KbButton>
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
