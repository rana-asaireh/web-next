'use client';

import React, {use} from 'react';
import {CreateRoutingDocumentForm} from '@settings/_lib/components/routing-docs/create-routing-document-form';

const UpdateRoutingDoc = (props: {
	params: Promise<{routingDocId: string}>;
}): React.ReactElement => {
	const params = use(props.params);
	const id = params['routingDocId'];

	return <CreateRoutingDocumentForm id={id} />;
};

export default UpdateRoutingDoc;
