'use client';

import React, {use} from 'react';
import {DynamicDocumentSubmitForm} from '@settings/_lib/components/dynamic-documents/dynamic-document-submit-form';

const DynamicDocumentUpdatePage = (props: {
	params: Promise<{dynamicDocumentId: string}>;
}): React.ReactElement => {
	const params = use(props.params);
	const id = params['dynamicDocumentId'];

	return <DynamicDocumentSubmitForm id={id} />;
};
export default DynamicDocumentUpdatePage;
