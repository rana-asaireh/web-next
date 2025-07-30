'use client';

import {Box, Card, Divider, Grid, GridCol, Text} from '@mantine/core';
import {ReactNode} from 'react';
import OfferLetterVariablesList from '@settings/_lib/components/offer-letters/offer-letter-variables-list';
import {FormProvider} from 'react-hook-form';
import {
	getOfferLetterEditorSchema,
	getOfferLetterNameSchema
} from '@settings/_lib/utils/offer-letter-schema';
import {useTranslations} from 'next-intl';
import OfferLetterEditor from '../offer-letter-editor';
import useOfferLetter from '../hooks/use-offer-letter';
import {IOfferLetterPayload} from '../models/offer-letter.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	KbInputsRenderer,
	KbBlockquoteMessage,
	KbButton
} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const CreateOfferLetterForm = (): ReactNode => {
	const t = useTranslations('offer_letters');
	const offerLetterNameSchema = getOfferLetterNameSchema({t});
	const {submitOfferLetter, loadingSubmit, error} = useOfferLetter({t});

	const allSchemas = [offerLetterNameSchema, getOfferLetterEditorSchema({t})];
	const methods = useZodForm<IOfferLetterPayload>({
		inputSchema: allSchemas
	});

	const onSubmitOfferLetter = async (data: IOfferLetterPayload) => {
		await submitOfferLetter({payload: data});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmitOfferLetter)}>
				<Grid>
					<GridCol span={{sm: 5, md: 3.5}}>
						<Card shadow="sm" radius="md" px={0}>
							<Box px="lg" mb="md">
								<KbInputsRenderer
									inputSchema={offerLetterNameSchema}
								/>
							</Box>
							<Divider />
							<OfferLetterVariablesList />
						</Card>
					</GridCol>
					<GridCol span={{sm: 7, md: 8.5}}>
						<Card px={0} pb={0}>
							<OfferLetterEditor />
							<Divider />
							{error?.message && (
								<Box mt="md">
									<KbBlockquoteMessage>
										<Text c={LAYOUT_COLORS.DANGER_COLOR}>
											{error?.message}
										</Text>
									</KbBlockquoteMessage>
								</Box>
							)}
							<Grid justify="flex-end" align="center" p="lg">
								<GridCol span={2}>
									<KbButton
										schema={{
											fullWidth: true,
											label: t('save'),
											type: 'submit',
											loading: loadingSubmit
										}}
									/>
								</GridCol>
							</Grid>
						</Card>
					</GridCol>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default CreateOfferLetterForm;
