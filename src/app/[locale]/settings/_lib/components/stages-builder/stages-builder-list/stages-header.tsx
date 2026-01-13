'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/stages-builder-list/routes.constants';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

interface StagesHeaderProps {
	onClickCreateButton: () => void;
}

export const StagesHeader = ({onClickCreateButton: _onClickCreateButton}: StagesHeaderProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const searchParams = useSearchParams();
	const templateId = searchParams.get('template');

	const handleCreateClick = (): void => {
		const createUrl = STAGES_BUILDER_ROUTES.STAGES_BUILDER_CREATE(templateId || undefined);
		window.location.href = createUrl;
	};

	return (
		<KbProtected requiredPermissions={[USER_PERMISSIONS.STAGE_BUILDER_CREATE]}>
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
