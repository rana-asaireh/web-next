import {Center, Stack, Text, ThemeIcon} from '@mantine/core';
import {IconLock} from '@tabler/icons-react';
import {MAIN_SIDE_NAV_DEFAULT_HEIGHT} from '@theme/_lib/constants/theme.constant';
import {useTranslations} from 'next-intl';

export const DownloadFilesAccessDenied = ({message}: {message?: string}): React.ReactElement => {
	const t = useTranslations('files');

	return (
		<Center h={MAIN_SIDE_NAV_DEFAULT_HEIGHT}>
			<Stack align="center" gap="md">
				<ThemeIcon size={64} radius="xl" color="red" variant="light">
					<IconLock size={32} />
				</ThemeIcon>
				<Text fw={600} size="xl">
					{t('access_denied')}
				</Text>
				<Text c="misc.9" ta="center" maw={360}>
					{message || t('access_denied_download_desc')}
				</Text>
			</Stack>
		</Center>
	);
};
