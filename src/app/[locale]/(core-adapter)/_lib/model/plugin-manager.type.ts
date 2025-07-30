export type Plugin<T> = {
	key: string; // Unique identifier for the plugin
	hoc: (Component: React.ComponentType<T>) => React.ComponentType<T>; // The HOC function that extends the base component
	priority?: number; // Priority to determine the order of application
	dependsOn?: string[]; // Plugins that this plugin depends on,
	description: string; // describe the main goal of the plugin
};
