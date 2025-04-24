import React, {ReactNode, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import Image from 'next/image';
import useFileUpload from '@core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';
import {IconFileText} from '@tabler/icons-react';
import {Box, Skeleton, ThemeIcon} from '@mantine/core';
import classes from '../styles/jb-file.module.css';

const JbFileDropzonePreview = ({
	files
}: {
	files?: string | string[];
}): ReactNode => {
	const {prepareFilesToPreview, fileUrls} = useFileUpload();
	const t = useTranslations('core');

	useEffect(() => {
		if (files) {
			prepareFilesToPreview({files});
		}
	}, [files]);

	const filesPreview = (
		<>
			{fileUrls?.map(({url, type}, index) => {
				return (
					<Box key={index}>
						{type === 'image' && (
							<Image
								alt={t('uploaded_file', {num: index})}
								src={url || ''}
								className={classes.objectFitContain}
								width="60"
								height="60"
								loading="lazy"
							/>
						)}
						{type === 'document' && (
							<ThemeIcon size="38" variant="transparent">
								<IconFileText />
							</ThemeIcon>
						)}
					</Box>
				);
			})}
			{!fileUrls?.length && <Skeleton height="60" width="60"></Skeleton>}
		</>
	);

	return <>{filesPreview}</>;
};

export default JbFileDropzonePreview;
