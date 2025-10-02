'use client';

import React, {use} from 'react';
import {DynamicDocumentCreateUpdateForm} from '@settings/_lib/components/dynamic-documents/dynamic-document-create-form';

const DynamicDocumentUpdatePage = (props: {
	params: Promise<{id: string}>;
}): React.ReactElement => {
	const params = use(props.params);
	const id = params['id'];

	return <DynamicDocumentCreateUpdateForm id={id} />;
};
export default DynamicDocumentUpdatePage;
