//SETUP:: example for plugin you can delete safely after looking

import {useTranslations} from 'next-intl';
import {getJobInformationSchema} from '@jobs/_lib/schemas/job-submit-schema/job-submit-information-schema';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';

export const WithPluginModifyValidation = <P,>(
	Component: React.ComponentType<P>
): React.FC<P> => {
	const t = useTranslations('mz');
	const {lookupType} = useUserLookupType();
	const jobInformationSchema = getJobInformationSchema({t, lookupType});
	if (jobInformationSchema?.fields?.[0]) {
		jobInformationSchema.fields[0].validations = [{rule: 'required'}];
	}

	const WrappedComponent = (props: P) => (
		<div style={{border: '2px solid blue'}}>
			<h3>WithPlugin</h3>
			<Component
				{...props}
				jobInformationSchemaProp={jobInformationSchema}
			/>
		</div>
	);

	WrappedComponent.displayName = `WithPluginModifyValidation(${Component.displayName || Component.name || 'Component'})`;

	return WrappedComponent;
};
