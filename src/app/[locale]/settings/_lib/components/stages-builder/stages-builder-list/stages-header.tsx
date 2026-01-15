'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/stages-builder-list/routes.constants';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';

export const StagesHeader = (): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const searchParams = useSearchParams();
	const templateId = searchParams.get('template');

	const handleCreateClick = (): void => {
		const createUrl = STAGES_BUILDER_ROUTES.STAGES_BUILDER_CREATE(templateId || undefined);
		window.location.href = createUrl;
	};

	return (
		<KbProtected {...SETTINGS_STAGE_BUILDER_PERMISSIONS.canCreateStagesBuilder()}>
			<KbButton
				schema={{
					variant: 'filled',
					size: 'lg',
					leftSection: <IconPlus size={20} />,
					label: t('create_new')
				}}
				onClick={handleCreateClick}
			/>
		</KbProtected>
	);
};
