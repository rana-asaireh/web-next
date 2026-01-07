import React, {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {ORG_STRUCTURE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import OrgStructureForm from '@settings/_lib/components/org-structure/org-structure-form';
import {useTranslations} from 'next-intl';

const OrgStructureCreatePage = (): ReactNode => {
	const t = useTranslations('org_structure_settings');

	return (
		<Stack gap="sm">
			<KbBackWithTitle
				title={t('create_new_organization_structure')}
				withBack
				route={ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE}
			/>

			<OrgStructureForm />
		</Stack>
	);
};

export default OrgStructureCreatePage;
