'use client';

import React from 'react';
import ScreenVisibilityForm from '@system-admin/_lib/components/screen-visibility/screen-visibility-form';
import {useScreenVisibilityPrepareFormData} from '@system-admin/_lib/hooks/screen-visibility/use-screen-visibilty-prepare-form-data';
import {ScreenVisibilityFormLoading} from '@system-admin/_lib/components/screen-visibility/screen-visibility-form-loading';

const ScreenVisibilityPage: React.FC = () => {
	const {inputSchema, defaultValues, isLoading} = useScreenVisibilityPrepareFormData();

	if (isLoading) return <ScreenVisibilityFormLoading />;

	return <ScreenVisibilityForm inputSchema={inputSchema} defaultValues={defaultValues} />;
};

export default ScreenVisibilityPage;
