import {Errors} from '@bloovo/web-core/models';
import {
	IElasticResponse,
	ITranslatedEntity,
	IKbTableBodyRow
} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface IDictionaries extends IElasticResponse {
	docs: IDictionary[];
}
export interface IDictionary {
	_id: string;
	key: string;
	translations: IDictionaryTranslation;
	category: ITranslatedEntity & {
		key: string;
	};
}
export interface IDictionaryTranslation {
	AR: {value: string};
	EN: {value: string};
}
export interface IUseDictionary {
	isLoadingFormDictionary: boolean;
	loadingDictionary: boolean;
	dictionaryData: IDictionaries | undefined;
	errorDictionary: Errors | null;
	isLoadingSyncDictionary: boolean;
	addTranslationDictionaryItem: ({
		fieldData,
		closeAddDictionaryModal
	}: {
		fieldData: FieldValues;
		closeAddDictionaryModal: () => void;
	}) => Promise<void>;
	editTranslationDictionaryItem: ({
		fieldData,
		id,
		closeEditDictionaryModal
	}: {
		fieldData: FieldValues;
		id: string;
		closeEditDictionaryModal: () => void;
	}) => Promise<void>;
	deleteTranslationDictionaryItem: ({
		id,
		closeDeleteDictionaryModal
	}: {
		id: string;
		closeDeleteDictionaryModal: () => void;
	}) => Promise<void>;
	getDictionaryTableBodyData: ({
		data
	}: {
		data: IDictionary[];
	}) => IKbTableBodyRow;
	syncTranslation: () => Promise<void>;
}
