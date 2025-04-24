'use client';

import React, {
	Dispatch,
	ReactNode,
	SetStateAction,
	useEffect,
	useState
} from 'react';
import {ITranslateFunction} from '@/core/models/translation.interface';
import JbButton from '@/core/ui/components/jb-button/jb-button';

import AddCertificateForm from './add-certificate-form';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {Box, Divider, Grid, Title} from '@mantine/core';
import CvCertificatesCard from './cv-certificates-card';
import useCvCertificate from '../hooks/use-cv-certificate';
import EditCertificateForm from './edit-certificate-form';

const UploadCVCertificates = ({
	t,
	methods,
	setOpenCertificateForm
}: {
	t: ITranslateFunction;
	methods: UseFormReturn;
	setOpenCertificateForm: Dispatch<SetStateAction<boolean>>;
}): ReactNode => {
	const {addCertificate, removeCertificate, updateCertificate, certificates} =
		useCvCertificate({methods});
	const [isOpenAddCertificate, setOpenAddCertificate] = useState(false);
	const [isOpenEditCertificate, setOpenEditCertificate] = useState(false);
	const [certificateIndex, setCertificateIndex] = useState<number>(0);
	const [certificateData, setCertificateData] = useState<FieldValues>();

	const openEditCertificate = (index: number, certificate: FieldValues) => {
		setCertificateData(certificate);
		setCertificateIndex(index);
		setOpenAddCertificate(false);
		setOpenEditCertificate(true);
	};

	useEffect(() => {
		setOpenCertificateForm(isOpenEditCertificate || isOpenAddCertificate);
	}, [isOpenAddCertificate, isOpenEditCertificate]);

	return (
		<Box my="md">
			{certificates?.length > 0 && (
				<>
					<Title order={6}> {t('certificates')}</Title>
					<Grid>
						{certificates?.map((item, index) => (
							<CvCertificatesCard
								key={item?.id}
								index={index}
								certificate={item}
								remove={(index: number) =>
									removeCertificate(index)
								}
								openEdit={openEditCertificate}
								methods={methods}
							/>
						))}
					</Grid>
					<Divider mb="md" />
				</>
			)}

			{isOpenEditCertificate && certificateData && (
				<EditCertificateForm
					t={t}
					index={certificateIndex}
					certificate={certificateData}
					update={updateCertificate}
					close={() => setOpenEditCertificate(false)}
					methods={methods}
				/>
			)}
			{isOpenAddCertificate && (
				<AddCertificateForm
					t={t}
					close={() => setOpenAddCertificate(false)}
					append={addCertificate}
					methods={methods}
				/>
			)}
			{!isOpenAddCertificate && !isOpenEditCertificate && (
				<Box mt="xl">
					<JbButton
						schema={{
							label: t('add_certificate'),
							variant: 'linkOutline',
							fullWidth: false
						}}
						onClick={() => setOpenAddCertificate(true)}
					/>
				</Box>
			)}
		</Box>
	);
};

export default UploadCVCertificates;
