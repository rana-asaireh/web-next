'use client';

import React, {ReactNode} from 'react';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {getUploadCvCertificateSchema} from '@jobs/_lib/utils/upload-cv-schema';
import {Flex, Grid, GridCol} from '@mantine/core';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import useFileUpload from '@/core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';
import JbButton from '@/core/ui/components/jb-button/jb-button';

const SubmitCertificateForm = ({
	t,
	loadingDelete,
	close,
	onSubmitCertificate
}: {
	t: ITranslateFunction;
	loadingDelete?: boolean;
	close: () => void;
	onSubmitCertificate: () => void;
}): ReactNode => {
	const uploadCvCertificateSchema = getUploadCvCertificateSchema({t});

	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();

	return (
		<>
			<Grid pb="sm">
				{uploadCvCertificateSchema?.map((schema) => {
					return (
						<GridCol span={schema.columnsSpan} key={schema.name}>
							<JbInputsRenderer
								inputSchema={schema}
								onFileUploadStart={onFileUploadStart}
								onFileUploadEnd={onFileUploadEnd}
							></JbInputsRenderer>
						</GridCol>
					);
				})}
			</Grid>
			<Flex justify="flex-start" gap="sm" my="lg">
				<JbButton
					schema={{
						label: t('cancel'),
						fullWidth: false,
						variant: 'linkOutline',
						loading: loadingDelete,
						disabled: loadingDelete || isUploading
					}}
					onClick={close}
				/>
				<JbButton
					schema={{
						label: t('save'),
						fullWidth: false,
						variant: 'linkOutline',

						disabled: isUploading
					}}
					onClick={onSubmitCertificate}
				/>
			</Flex>
		</>
	);
};

export default SubmitCertificateForm;
