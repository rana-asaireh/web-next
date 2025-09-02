/* eslint-disable max-lines */
import jsPDF from 'jspdf';

export const generateUserProfileTemplate = async (): Promise<
	Blob | undefined
> => {
	const doc = new jsPDF();
	if (!doc) return;

	return doc?.output('blob');
};
