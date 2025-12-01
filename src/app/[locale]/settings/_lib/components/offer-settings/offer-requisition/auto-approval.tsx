import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {getOfferRequisitionAutoApprovalSchema} from '@settings/_lib/utils/offer-requisition-schema';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {FormProvider} from 'react-hook-form';
import {useOfferRequisitionAutoApproval} from '@settings/_lib/hooks/offer-requisition/use-offer-requisition-auto-approval';

const AutoApproval = (): ReactNode => {
	const t = useTranslations('offer_requisition');
	const autoApprovalSchema = getOfferRequisitionAutoApprovalSchema({t});
	const methods = useZodForm({inputSchema: autoApprovalSchema});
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
