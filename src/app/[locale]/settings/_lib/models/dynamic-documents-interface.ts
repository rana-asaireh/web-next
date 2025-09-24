import {
	IElasticResponse,
	IKbListCardItem,
	IKbOption
} from '@bloovo/web-core/ui';

export interface IDynamicDocument extends IKbListCardItem {
	content: string;
	deleted: boolean;
	created_at: string;
	updatedAt: string;
}

export interface IDynamicDocumentsList extends IElasticResponse {
	docs: IDynamicDocument[];
	limit: number;
	totalDocs: number;
}
export interface IDynamicDocuments {
	documents: IDynamicDocument[];
	page: number | undefined;
	limit: number | undefined;
	pages: number | undefined;
	totalDocs: number | undefined;
	modalState: {opened: boolean; doc: IDynamicDocument | null};
	isLoading: boolean;
	handlePageChange: (newPage: number) => void;
	handleSearch: ({query, filter}: {query: string; filter: string}) => void;
	handleEdit: (doc: IDynamicDocument) => void;
	openDeleteModal: (doc: IDynamicDocument) => void;
	closeDeleteModal: () => void;
	handleDeleteConfirm: ({item}: {item: IDynamicDocument}) => Promise<void>;
	filterOptions: IKbOption[];
}
export enum FilterStatusOptions {
	ACTIVE = 'active',
	DELETED = 'deleted',
	ALL = 'all'
}
