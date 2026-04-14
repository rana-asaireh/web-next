import classes from './styles/view-file-preview.module.css';

export const ViewFilePreview = ({viewingFileUrl}: {viewingFileUrl: string}): React.ReactElement => {
	return <iframe src={viewingFileUrl} className={classes.viewFile} title="File Preview" />;
};
