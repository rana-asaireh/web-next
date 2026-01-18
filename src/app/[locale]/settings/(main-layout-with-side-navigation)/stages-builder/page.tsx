'use client';

import React from 'react';
import {StagesTemplateList} from '@/app/[locale]/settings/_lib/components/stages-builder/stages-builder-template-list/stages-template-list';
import StagesList from '@/app/[locale]/settings/_lib/components/stages-builder/stages-builder-list/stages-list';
import {useWebsiteSettings} from '@/app/[locale]/settings/_lib/hooks/use-website-settings';

const StagesBuilderListPage = (): React.ReactElement => {
	const {settings: websiteSettings} = useWebsiteSettings();
	const {stage_templates_enabled} = websiteSettings || {};

	return stage_templates_enabled ? <StagesTemplateList /> : <StagesList />;
};

export default StagesBuilderListPage;
