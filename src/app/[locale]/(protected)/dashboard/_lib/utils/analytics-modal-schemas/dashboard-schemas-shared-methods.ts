import {formatDate as formatDateCore, isNullable} from '@bloovo/web-core/utils';
import {IRawApiData} from '@dashboard/_lib/models/common.types';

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

export const getInductionDate = ({joiningDateStr, locale}: {joiningDateStr?: string; locale?: string}): string => {
	if (!joiningDateStr) return '';
	const joiningDate = new Date(joiningDateStr);
	joiningDate.setDate(joiningDate.getDate() + 1);

	return formatDateCore({dateString: joiningDate.toISOString(), locale: (locale || 'EN').toUpperCase()});
};

export const getTranslation = (translations: unknown, locale: string): IRawApiData =>
	toRecord(toRecord(translations)[locale]);

export const formatDashboardValue = (val: number | string | undefined | null): string => {
	if (isNullable({value: val}) || val === 0 || val === '0') return '-';

	return String(val);
};
