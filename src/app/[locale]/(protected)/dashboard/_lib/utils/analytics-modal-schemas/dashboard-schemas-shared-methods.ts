import {IRawApiData} from '@dashboard/_lib/models/common.types';

export const formatDate = ({dateStr}: {dateStr?: string}): string => {
	if (!dateStr) return '';
	try {
		return new Date(dateStr).toLocaleDateString('en-GB');
	} catch {
		return dateStr;
	}
};

export const toRecord = (val: unknown): IRawApiData =>
	val && typeof val === 'object' && !Array.isArray(val) ? (val as IRawApiData) : {};

export const toArray = (val: unknown): IRawApiData[] => (Array.isArray(val) ? (val as IRawApiData[]) : []);

export const getRemainingDays = ({joiningDateStr}: {joiningDateStr?: string}): string => {
	if (!joiningDateStr) return '';
	const joiningDate = new Date(joiningDateStr);
	const today = new Date();
	joiningDate.setUTCHours(0, 0, 0, 0);
	today.setUTCHours(0, 0, 0, 0);
	const diffDays = Math.ceil((joiningDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

	return diffDays > 0 ? String(diffDays) : '';
};

export const getInductionDate = ({joiningDateStr}: {joiningDateStr?: string}): string => {
	if (!joiningDateStr) return '';
	const joiningDate = new Date(joiningDateStr);
	joiningDate.setDate(joiningDate.getDate() + 1);

	return formatDate({dateStr: joiningDate.toISOString()});
};

export const getTranslation = (translations: unknown, locale: string): IRawApiData =>
	toRecord(toRecord(translations)[locale]);
