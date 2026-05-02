'use client';

import {Container} from '@mantine/core';
import classes from '@files/_lib/components/view/styles/view-file-preview.module.css';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import dynamic from 'next/dynamic';
import {useLocale} from 'next-intl';

const PDFViewer = dynamic(() => import('@embedpdf/react-pdf-viewer').then((m) => m.PDFViewer), {ssr: false});

export const ViewFilePreview = ({
	viewingFileUrl,
	fileName,
	fileType
}: {
	viewingFileUrl: string;
	fileName: string;
	fileType: string;
}): React.ReactElement => {
	const locale = useLocale();
	const isPdf = fileType === 'application/pdf';
	const {settings} = useWebsiteSettings();
	const disabledCategories = [
		'document-open',
		'document-close',
		'document-capture',
		'document-fullscreen',
		'document-protect',
		'redaction',
		'form',
		'insert',
		'panel',
		'annotation'
	];
	const disablePdfExport = !!settings?.disable_export_pdf_in_view_file;
	const disablePdfPrint = !!settings?.disable_print_pdf_in_view_file;

	if (disablePdfExport && disablePdfPrint) {
		disabledCategories.push('document');
	} else {
		if (disablePdfExport) disabledCategories.push('document-export');
		if (disablePdfPrint) disabledCategories.push('document-print');
	}

	if (!isPdf) {
		return <iframe src={viewingFileUrl} className={classes.viewFile} title={fileName || 'File Preview'} />;
	}

	return (
		<Container dir="ltr" style={{height: '100vh'}}>
			<PDFViewer
				config={{
					src: viewingFileUrl,
					theme: {preference: 'light'},
					disabledCategories,
					worker: false,
					wasmUrl: `/${locale}/pdfium.wasm`,
					stamp: {
						defaultLibrary: false,
						manifests: []
					}
				}}
				style={{width: '100%', height: 'calc(100vh - 30px)'}}
			/>
		</Container>
	);
};
