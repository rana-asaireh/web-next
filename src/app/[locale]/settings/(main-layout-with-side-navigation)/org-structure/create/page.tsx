import React, {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {ORG_STRUCTURE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import OrgStructureForm from '@settings/_lib/components/organization-settings/org-structure-form';

const OrgStructureCreatePage = (): ReactNode => {
	const t = useTranslations('org_structure_settings');

	return (
		<Stack gap={0}>
			<KbBackWithTitle
				title={t('create_new_organization_structure')}
				withBack
				withLocale
				route={ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE}
			/>

			<OrgStructureForm />
		</Stack>
	);
};

export default OrgStructureCreatePage;
