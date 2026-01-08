export interface IFolder {
	_id: string;
	name: string;
	parent?: string;
	created_at: string;
	updated_at: string;
	__v: number;
	created_by?: {
		full_name?: string;
		at?: string;
	};
	updated_by?: {
		full_name?: string;
		at?: string;
	};
	deleted?: boolean;
}

export interface IFolderList {
	docs: IFolder[];
	totalDocs: number;
	page: number;
	limit: number;
}
