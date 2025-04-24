import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Container, Text, Title} from '@mantine/core';
import {IconExclamationCircle} from '@tabler/icons-react';
import {ROUTES} from '@auth/_lib/constants/constants';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import ErrorsWrapperBackground from '../_lib/components/errors-wrapper-background/errors-wrapper-background';

export default function Custom404(): React.ReactNode {
	const t = useTranslations('errors');

	return (
		<ErrorsWrapperBackground>
			<Container ta="center" p="xl">
				<Title c={LAYOUT_COLORS.DANGER_COLOR} fz={120}>
					4
					<IconExclamationCircle
						strokeWidth={1}
						size={80}
						color="var(--mantine-color-danger-5)"
					/>
					4
				</Title>
				<Title order={4} mt="lg">
					{t('not_found_title')}
				</Title>
				<Text c={LAYOUT_COLORS.SUB_HEADING} fz="xl" mt="md" mb="lg">
					{t('not_found_content')}
				</Text>
				<JbLink href={ROUTES.LANDING_PAGE}>
					<JbButton
						schema={{
							label: t('back_to_home'),
							fullWidth: false,
							size: 'lg'
						}}
					/>
				</JbLink>
			</Container>
		</ErrorsWrapperBackground>
	);
}
