'use client';

import {Box, Card, Divider, Grid, GridCol} from '@mantine/core';
import {ReactNode, useEffect} from 'react';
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
import {IOfferLetterPayload} from '../models/offer-letter.interface';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';

const EditOfferLetterForm = (): ReactNode => {
	const t = useTranslations('offer_letters');
	const {submitOfferLetter, offerLetter, loadingSubmit} = useOfferLetter({t});
	const offerLetterNameSchema = getOfferLetterNameSchema({
		t,
		disabled: offerLetter?.fixed
	});

	const allSchemas = [offerLetterNameSchema, getOfferLetterEditorSchema({t})];
	const methods = useForm<IOfferLetterPayload>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: allSchemas
			})
		)
	});

	useEffect(() => {
		if (offerLetter?._id) {
			methods.reset({
				name: offerLetter?.name,
				content: offerLetter?.content
			});
		}
	}, [offerLetter]);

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
							<OfferLetterEditor isFixed={offerLetter?.fixed} />
							<Divider />
							<Grid justify="flex-end" align="center" p="lg">
								<GridCol span={2}>
									<JbButton
										schema={{
											fullWidth: true,
											label: t('save'),
											type: 'submit',
											loading: loadingSubmit,
											disabled: offerLetter?.fixed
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

export default EditOfferLetterForm;
