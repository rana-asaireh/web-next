'use client';

import React, {use} from 'react';
import {RoutingDocumentForm} from '@settings/_lib/components/offer-settings/routing-docs/routing-document-form';

const RoutingDocsUpdatePage = (props: {
	params: Promise<{routingDocId: string}>;
}): React.ReactElement => {
	const params = use(props.params);
	const id = params['routingDocId'];

	return <RoutingDocumentForm id={id} />;
};

export default RoutingDocsUpdatePage;
