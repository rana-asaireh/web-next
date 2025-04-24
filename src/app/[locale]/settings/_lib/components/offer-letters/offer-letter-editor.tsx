import {Box, Divider, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {getOfferLetterEditorSchema} from '@settings/_lib/utils/offer-letter-schema';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';

const OfferLetterEditor = ({
	isFixed = false
}: {
	isFixed?: boolean;
}): ReactNode => {
	const t = useTranslations('offer_letters');
	const offerLetterEditorSchema = getOfferLetterEditorSchema({
		t,
		disabled: isFixed
	});

	return (
		<Stack>
			<Title order={6} px="lg" py="md">
				{t('offer_letter')}
			</Title>
			<Divider />
			<Box p="lg" className="custom-editor">
				<JbInputsRenderer inputSchema={offerLetterEditorSchema} />
			</Box>
		</Stack>
	);
};

export default OfferLetterEditor;
