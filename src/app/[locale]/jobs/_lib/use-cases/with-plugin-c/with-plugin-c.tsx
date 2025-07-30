//SETUP:: example for plugin you can delete safely after looking

export const WithPluginC = <P extends object>(
	Component: React.ComponentType<P>
): React.FC<P> => {
	const WrappedComponent = (props: P) => (
		<div style={{border: '2px solid blue'}}>
			<h3>Plugin C</h3>
			<Component {...props} />
		</div>
	);

	WrappedComponent.displayName = `WithPluginC(${Component.displayName || Component.name || 'Component'})`;

	return WrappedComponent;
};
