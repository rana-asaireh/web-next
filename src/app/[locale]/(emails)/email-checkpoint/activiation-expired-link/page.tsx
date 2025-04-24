import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Container, Text, Title} from '@mantine/core';
import {IconInfoTriangleFilled} from '@tabler/icons-react';
import {ROUTES} from '@auth/_lib/constants/constants';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import ErrorsWrapperBackground from '@errors/_lib/components/errors-wrapper-background/errors-wrapper-background';

const ActivationExpiredLink = (): React.ReactNode => {
	const t = useTranslations('errors');

	return (
		<ErrorsWrapperBackground>
			<Container ta="center" p="xl">
				<Title c={LAYOUT_COLORS.DANGER_COLOR} fz={120}>
					<IconInfoTriangleFilled
						strokeWidth={1}
						size={80}
						color="var(--mantine-color-danger-5)"
					/>
				</Title>
				<Title order={4}>{t('activation_link_expired')}</Title>
				<Text
					c={LAYOUT_COLORS.SUB_HEADING}
					w="450px"
					ta="center"
					mt="md"
					mb="lg"
				>
					{t('activation_link_expired_message')}
				</Text>
				<JbLink href={ROUTES.LANDING_PAGE}>
					<JbButton
						schema={{
							label: t('go_to_signin'),
							fullWidth: false,
							size: 'lg'
						}}
					/>
				</JbLink>
			</Container>
		</ErrorsWrapperBackground>
	);
};

export default ActivationExpiredLink;
