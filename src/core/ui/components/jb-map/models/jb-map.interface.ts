export interface ICoordinates {
	lat: number;
	lng: number;
}

export interface IUseJbMapReturn {
	position: ICoordinates | null;
	isLoaded: boolean;
	loadError: Error | undefined;
	error: string | null;
}
