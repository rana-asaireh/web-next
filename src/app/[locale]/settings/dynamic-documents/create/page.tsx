'use client';

import React from 'react';
import {ICreateDynamicDocumentProps} from '@settings/_lib/models/dynamic-documents-interface';
import {DynamicDocumentCreateUpdateForm} from '@settings/_lib/components/dynamic-documents/dynamic-document-create-form';

const DynamicDocumentCreatePage: React.FC<ICreateDynamicDocumentProps> = () => {
	return <DynamicDocumentCreateUpdateForm />;
};
export default DynamicDocumentCreatePage;
