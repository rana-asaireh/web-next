'use client';

import {ReactNode} from 'react';
import EditProfile from '@employer/_lib/components/employer/edit-profile/edit-profile';
import {useTranslations} from 'next-intl';
import {Title} from '@mantine/core';

const Page = (): ReactNode => {
	const t = useTranslations('employer');

	return (
		<>
			<Title order={3}>{t('edit_profile')}</Title>
			<EditProfile></EditProfile>
		</>
	);
};
export default Page;
