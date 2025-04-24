'use client';

import React, {ReactNode, useEffect} from 'react';
import {FieldValues, useFormContext, UseFormReturn} from 'react-hook-form';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {Title, Stack} from '@mantine/core';
import SubmitCertificateForm from './submit-certificate-form';
import useFileUpload from '@/core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';
import useCvCertificate from '../hooks/use-cv-certificate';

const AddCertificateForm = ({
	t,
	close,
	append,
	methods
}: {
	t: ITranslateFunction;
	close: () => void;
	append: (fieldData: FieldValues) => void;
	methods: UseFormReturn;
}): ReactNode => {
	const {deleteFileFromServer, loadingDelete} = useFileUpload();
	const {getValues, trigger, clearErrors} = useFormContext();
	const {resetCertificateForm, certificateFields} = useCvCertificate({
		methods
	});

	const addCertificateHandler = async () => {
		const isValid = await trigger(certificateFields);
		if (!isValid) return;
		const {courseTitle, country, city, startDate, endDate, certificate} =
			getValues();
		append({courseTitle, country, city, startDate, endDate, certificate});
		resetCertificateForm();
		close();
	};

	const handleCancelCertificateForm = async () => {
		const {certificate} = getValues();
		if (certificate) {
			await deleteFileFromServer({ids: [certificate]});
		}
		resetCertificateForm();
		clearErrors(certificateFields);
		close();
	};
	useEffect(() => {
		resetCertificateForm();
	}, []);

	return (
		<Stack>
			<Title mt="sm" order={6}>
				{t('add_certificate')}
			</Title>
			<SubmitCertificateForm
				t={t}
				close={handleCancelCertificateForm}
				loadingDelete={loadingDelete}
				onSubmitCertificate={addCertificateHandler}
			/>
		</Stack>
	);
};

export default AddCertificateForm;
