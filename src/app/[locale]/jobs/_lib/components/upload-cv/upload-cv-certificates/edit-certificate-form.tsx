'use client';

import React, {ReactNode, useEffect} from 'react';
import {FieldValues, useFormContext, UseFormReturn} from 'react-hook-form';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {Title, Stack} from '@mantine/core';

import SubmitCertificateForm from './submit-certificate-form';
import useCvCertificate from '../hooks/use-cv-certificate';

const EditCertificateForm = ({
	index,
	certificate,
	t,
	close,
	update,
	methods
}: {
	certificate: FieldValues;
	index: number;
	t: ITranslateFunction;
	close: () => void;
	update: (index: number, fieldData: FieldValues) => void;
	methods: UseFormReturn;
}): ReactNode => {
	const {trigger, getValues, clearErrors} = useFormContext();
	const {setCertificateData, resetCertificateForm, certificateFields} =
		useCvCertificate({
			methods
		});

	const updateCertificateHandler = async () => {
		const isValid = await trigger(certificateFields);
		if (!isValid) return;
		const {courseTitle, country, city, startDate, endDate, certificate} =
			getValues();

		update(index, {
			courseTitle,
			country,
			city,
			startDate,
			endDate,
			certificate
		});
		resetCertificateForm();
		close();
	};

	const handleCancelCertificateForm = async () => {
		close();
		clearErrors(certificateFields);
		resetCertificateForm();
	};

	useEffect(() => {
		if (certificate) {
			setCertificateData({certificate});
		}
	}, [certificate]);

	return (
		<Stack>
			<Title mt="sm" order={6}>
				{t('edit_certificate')}
			</Title>
			<SubmitCertificateForm
				t={t}
				close={handleCancelCertificateForm}
				onSubmitCertificate={updateCertificateHandler}
			/>
		</Stack>
	);
};

export default EditCertificateForm;
