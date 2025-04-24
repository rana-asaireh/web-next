import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

export interface IUseEmployersActions {
	handleActivationModal: () => void;
	handleEmployerActivation: () => void;
	isActivationModalOpen: boolean;
	isLoadingAction: boolean;
}
export interface IEmployersStaticData {
	allEmployers: number;
	activeEmployers: number;
	pendingEmployers: number;
}
export interface IEmployersList extends IElasticResponse {
	docs: IEmployer[];
}

export interface IEmployer {
	_id: string;
	companyName: string;
	email: string;
	companyLogo: string;
	establishmentDate: string;
	city: ITranslatedEntity;
	country: ITranslatedEntity;
	isActive: boolean;
	sector: ITranslatedEntity;
}
