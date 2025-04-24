import {IProcessLogCreatedBy} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/models/process-logs.interface';
import {IFileResponseWithInfo} from '@core/models/api-response.interface';

export type DocumentType = 'offer' | 'signed-offer' | 'checklist';

export interface IDocument {
	category: DocumentType;
	createdAt: string;
	createdBy: IProcessLogCreatedBy;
	document: IFileResponseWithInfo;
	sequence: number;
}
