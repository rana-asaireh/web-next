'use client';

import {Box, Card, Divider, Grid, GridCol, Text} from '@mantine/core';
import {ReactNode} from 'react';
import OfferLetterVariablesList from '@settings/_lib/components/offer-letters/offer-letter-variables-list';
import {FormProvider, useForm} from 'react-hook-form';
import {
	getOfferLetterEditorSchema,
	getOfferLetterNameSchema
} from '@settings/_lib/utils/offer-letter-schema';
import {useTranslations} from 'next-intl';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import OfferLetterEditor from '../offer-letter-editor';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import useOfferLetter from '../hooks/use-offer-letter';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {IOfferLetterPayload} from '../models/offer-letter.interface';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

const CreateOfferLetterForm = (): ReactNode => {
	const t = useTranslations('offer_letters');
	const offerLetterNameSchema = getOfferLetterNameSchema({t});
	const {submitOfferLetter, loadingSubmit, error} = useOfferLetter({t});

	const allSchemas = [offerLetterNameSchema, getOfferLetterEditorSchema({t})];
	const methods = useForm<IOfferLetterPayload>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: allSchemas
			})
		)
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
								<JbInputsRenderer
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
									<JbBlockquoteMessage>
										<Text c={LAYOUT_COLORS.DANGER_COLOR}>
											{error?.message}
										</Text>
									</JbBlockquoteMessage>
								</Box>
							)}
							<Grid justify="flex-end" align="center" p="lg">
								<GridCol span={2}>
									<JbButton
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
