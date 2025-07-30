import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';
import {ILocalizedCompanyInfoInterface} from '@users/_lib/models/employer-profile.interface';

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
	translations?: ILocalizedCompanyInfoInterface;
}
