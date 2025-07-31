//SETUP:: example for plugin you can delete safely after looking

import {useTranslations} from 'next-intl';
import {getJobInformationSchema} from '@jobs/_lib/schemas/job-submit-schema/job-submit-information-schema';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';

export const WithPluginHideField = <P,>(
	Component: React.ComponentType<P>
): React.FC<P> => {
	const t = useTranslations('test');
	const {lookupType} = useUserLookupType();
	const jobInformationSchema = getJobInformationSchema({t, lookupType});

	delete jobInformationSchema.fields[1];
	const WrappedComponent = (props: P) => (
		<div style={{border: '2px solid blue'}}>
			<h3>hide plugin</h3>
			<Component
				{...props}
				jobInformationSchemaProp={jobInformationSchema}
			/>
		</div>
	);

	WrappedComponent.displayName = `WithPluginHideField(${Component.displayName || Component.name || 'Component'})`;

	return WrappedComponent;
};
