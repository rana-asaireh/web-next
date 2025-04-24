import React from 'react';
import {Container, Group} from '@mantine/core';
import {useTranslations} from 'next-intl';
import JbCopyRight from '@/core/ui/components/jb-copyright/jb-copyright';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {ROUTES} from '@auth/_lib/constants/constants';

const AuthFooter: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<Container size="xl" pb="xl" pt={{sm: 'lg', lg: 0}}>
			<Group justify="space-between" align="center">
				<JbCopyRight />
				<Group gap="xl">
					<JbLink
						href={ROUTES.TERMS_AND_CONDITIONS}
						color={LAYOUT_COLORS.HEADING}
					>
						{t('terms_and_conditions')}
					</JbLink>
					<JbLink href={ROUTES.PRIVACY} color={LAYOUT_COLORS.HEADING}>
						{t('privacy')}
					</JbLink>
				</Group>
			</Group>
		</Container>
	);
};

export default AuthFooter;
