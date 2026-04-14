import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {FieldValues, FormProvider, UseFormReturn} from 'react-hook-form';
import {useOfferRequisitionAutoApproval} from '@settings/_lib/hooks/offer-requisition/use-offer-requisition-auto-approval';

const AutoApproval = ({methods}: {methods: UseFormReturn<FieldValues>}): ReactNode => {
	const t = useTranslations('offer_requisition');
	const {schema} = useOfferRequisitionAutoApproval({t, methods});

	return (
		<FormProvider {...methods}>
			<Stack>
				{schema.map((schema) => {
					return <KbInputsRenderer key={schema.name} inputSchema={schema} />;
				})}
			</Stack>
		</FormProvider>
	);
};

export default AutoApproval;
