export interface IDashboardOffers {
	total_number_of_rejected_offers: number;
	total_number_of_accepted_offers: number;
}

export interface IUseDashboardOffers {
	offersData: IDashboardOffers | undefined;
	isLoading: boolean;
}
