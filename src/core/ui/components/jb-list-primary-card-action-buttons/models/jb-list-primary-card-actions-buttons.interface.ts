export interface IJobCardActionButtonProps {
	[key: string]: unknown; // You can use a more specific type if needed
}
export interface IJobCardActionButton {
	name: string;
	Component: React.ComponentType<IJobCardActionButtonProps>;
	props?: IJobCardActionButtonProps; // Optional props
	allowedUserTypes?: string[];
}
