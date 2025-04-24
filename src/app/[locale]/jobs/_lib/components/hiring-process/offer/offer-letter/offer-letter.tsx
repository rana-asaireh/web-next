import {Box, Flex, Grid, GridCol, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import OfferLetterForm from './offer-letter-form';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import OfferLetterDetails from './offer-letter-details';
import {useFormContext} from 'react-hook-form';
import useOfferLetters from '../hooks/use-offer-letters';
import {OfferType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';
import {OFFER_TYPES} from '@jobs/_lib/constants/hiring-process';

const OfferLetter = ({
	offerType,
	offerLetterEditorSchema,
	setIsRegeneratingMode,
	changeOfferTypeTab
}: {
	offerType: string;
	offerLetterEditorSchema: InputSchema[];
	setIsRegeneratingMode?: React.Dispatch<React.SetStateAction<boolean>>;
	changeOfferTypeTab?: (offerType: OfferType) => void;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {watch, setValue} = useFormContext();
	const selectedOfferLetterId = watch('offer_letter_template');
	const {handleSelectedOfferLetter} = useOfferLetters({
		setValue,
		selectedOfferLetterId
	});

	return (
		<Grid>
			<GridCol span={{md: 5, lg: 4}}>
				{offerType === OFFER_TYPES.LETTER && (
					<OfferLetterDetails
						setIsRegeneratingMode={setIsRegeneratingMode}
						changeOfferTypeTab={changeOfferTypeTab}
						handleSelectedOfferLetter={handleSelectedOfferLetter}
					/>
				)}
			</GridCol>
			<GridCol span={{md: 7, lg: 8}}>
				<Stack gap="lg" w="100%">
					<Flex justify="center" align="center">
						<Title order={6}>{t('offer_letter')}</Title>
					</Flex>
					<Box className="custom-editor">
						<OfferLetterForm
							offerLetterEditorSchema={offerLetterEditorSchema}
						/>
					</Box>
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default OfferLetter;
