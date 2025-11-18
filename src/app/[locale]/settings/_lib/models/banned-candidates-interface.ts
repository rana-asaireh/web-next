import {
	IElasticResponse,
	IKbTableBodyRow,
	IKbTableHead,
	InputSchema
} from '@bloovo/web-core/ui';
import {SubmitHandler, UseFormReturn} from 'react-hook-form';

export interface IBannedCandidateList extends IElasticResponse {
	docs: IBannedCandidateListItem[];
}
export interface IBannedCandidateListItem {
	candidate_id: string;
	created_at: string;
	end_date: string;
	reason: string;
	_id: string;
}

export interface IBannedCandidate {
	bannedCandidatesData?: IBannedCandidateList;
	isLoading: boolean;
	error: Error | null;
	bannedCandidatesTableHead: IKbTableHead;
	tableBody: IKbTableBodyRow;
	openModal: () => void;
	closeModal: () => void;
	isModalOpened: boolean;
	initialValues?: IBannedCandidateListItem;
	handleEdit: (bannedCandidate: IBannedCandidateListItem) => void;
	isDeleteBannedCandidatesModalOpen: boolean;
	openDeleteBannedCandidatesModal: () => void;
	closeDeleteBannedCandidatesModal: () => void;
	deleteBannedCandidatesItem: ({
		candidateId
	}: {
		candidateId?: string;
	}) => Promise<void>;
	isLoadingDeleteBannedCandidates: boolean;
}

export interface IBannedCandidateModalProps {
	isModalOpened: boolean;
	closeModal: () => void;
	initialValues?: IBannedCandidateListItem;
}

export interface IBannedCandidateForm {
	methods: UseFormReturn<IBannedCandidateListItem>;
	inputSchema: InputSchema[];
	title: string;
	submitLabel: string;
	onSubmit: SubmitHandler<IBannedCandidateListItem>;
	isSubmitting: boolean;
}

export interface IBannedCandidateDeleteModalProps {
	isDeleteBannedCandidatesModalOpen: boolean;
	openDeleteBannedCandidatesModal: () => void;
	closeDeleteBannedCandidatesModal: () => void;
	deleteBannedCandidatesItem: ({
		candidateId
	}: {
		candidateId?: string;
	}) => Promise<void>;
	isLoadingDeleteBannedCandidates: boolean;
	candidateId?: string;
}
