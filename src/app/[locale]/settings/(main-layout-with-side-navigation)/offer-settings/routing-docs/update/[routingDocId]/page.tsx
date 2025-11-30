import React from 'react';
import {RoutingDocumentForm} from '@settings/_lib/components/offer-settings/routing-docs/routing-document-form';

const RoutingDocsUpdatePage = (props: {
	params: {routingDocId: string};
}): React.ReactElement => {
	const params = props.params;
	const id = params['routingDocId'];

	return <RoutingDocumentForm id={id} />;
};

export default RoutingDocsUpdatePage;
